"""Intercept only the native process boundary; no tests play sound."""

import contextlib
import importlib.util
import io
import json
from pathlib import Path
import subprocess
import unittest
from unittest.mock import patch


SPEC = importlib.util.spec_from_file_location(
    "audible_attention_speak", Path(__file__).parents[1] / "scripts" / "speak.py"
)
speech = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(speech)

NONEMPTY = "estimated duration: 5.533741 sec\naudio bytes: 244038\n"
EMPTY = "estimated duration: 0.000000 sec\naudio bytes: 0\n"


class SpeechBoundaryTests(unittest.TestCase):
    def invoke(self, info=NONEMPTY, failure=None):
        played = []
        clips = []

        def native(arguments, **_options):
            command = Path(arguments[0]).name
            if command == failure:
                raise subprocess.CalledProcessError(1, arguments)
            if command == "say":
                clip = Path(arguments[2])
                clip.write_bytes(b"synthetic process-boundary file")
                clips.append(clip)
            if command == "afplay":
                played.append(arguments[1])
            return subprocess.CompletedProcess(
                arguments, 0, stdout=info if command == "afinfo" else "", stderr=""
            )

        output, errors = io.StringIO(), io.StringIO()
        with (
            patch.object(speech.sys, "platform", "darwin"),
            patch.object(speech.subprocess, "run", side_effect=native),
            contextlib.redirect_stdout(output),
            contextlib.redirect_stderr(errors),
        ):
            status = speech.main(["A decision is needed in the chat."])
        self.assertTrue(all(not clip.exists() for clip in clips), "temporary audio survives")
        return status, output.getvalue(), errors.getvalue(), played

    def test_zero_audio_success_from_say_never_plays_or_reports_delivery(self):
        status, output, errors, played = self.invoke(info=EMPTY)
        self.assertEqual(status, 1)
        self.assertEqual(output, "")
        self.assertEqual(played, [])
        self.assertIn("No usable speech audio", errors)

    def test_missing_or_nonpositive_duration_never_plays(self):
        for info in ("audio bytes: 244038\n", "estimated duration: 0 sec\naudio bytes: 42\n"):
            with self.subTest(info=info):
                status, output, _errors, played = self.invoke(info=info)
                self.assertEqual((status, output, played), (1, "", []))

    def test_valid_audio_completes_playback_without_claiming_human_receipt(self):
        status, output, errors, played = self.invoke()
        self.assertEqual(status, 0)
        self.assertEqual(errors, "")
        self.assertEqual(len(played), 1)
        self.assertEqual(
            json.loads(output),
            {"status": "playback_completed", "audio_bytes": 244038, "duration_seconds": 5.533741},
        )

    def test_native_failures_are_not_reported_as_success(self):
        for command in ("say", "afinfo", "afplay"):
            with self.subTest(command=command):
                status, output, errors, _played = self.invoke(failure=command)
                self.assertEqual((status, output), (1, ""))
                self.assertIn("failed", errors)

    def test_other_hosts_fail_before_native_commands(self):
        with patch.object(speech.sys, "platform", "linux"), patch.object(speech.subprocess, "run") as native:
            with self.assertRaises(speech.SpeechError):
                speech.speak("A decision is needed.")
            native.assert_not_called()


if __name__ == "__main__":
    unittest.main()
