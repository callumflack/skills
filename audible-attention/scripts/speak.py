#!/usr/bin/env python3
"""Verify speech data before playback; do not confuse process success with hearing."""

import argparse
import json
import math
from pathlib import Path
import re
import subprocess
import sys
import tempfile


class SpeechError(Exception):
    pass


def run_command(arguments, phase):
    try:
        return subprocess.run(
            arguments, capture_output=True, text=True, check=True, timeout=30
        )
    except (OSError, subprocess.SubprocessError) as error:
        raise SpeechError(f"{phase} failed; audible delivery is not confirmed") from error


def speak(message):
    if sys.platform != "darwin":
        raise SpeechError("This helper requires macOS; use an approved speech tool for this host")
    with tempfile.TemporaryDirectory(prefix="agent-attention-") as directory:
        clip = Path(directory) / "attention.aiff"
        run_command(["/usr/bin/say", "-o", str(clip), message], "Speech synthesis")
        info = run_command(["/usr/bin/afinfo", str(clip)], "Audio inspection").stdout
        byte_match = re.search(r"^audio bytes:\s*(\d+)\s*$", info, re.MULTILINE)
        duration_match = re.search(
            r"^estimated duration:\s*([0-9.]+)\s+sec\s*$", info, re.MULTILINE
        )
        audio_bytes = int(byte_match.group(1)) if byte_match else 0
        try:
            duration = float(duration_match.group(1)) if duration_match else 0
        except ValueError:
            duration = 0
        if (
            not clip.is_file()
            or clip.stat().st_size == 0
            or audio_bytes <= 0
            or not math.isfinite(duration)
            or duration <= 0
        ):
            raise SpeechError(
                "No usable speech audio was produced. If sandboxed, retry the same authorized helper through the normal outside-sandbox path."
            )
        run_command(["/usr/bin/afplay", str(clip)], "Audio playback")
        return {
            "status": "playback_completed",
            "audio_bytes": audio_bytes,
            "duration_seconds": duration,
        }


def main(arguments=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("message", help="One concise, non-sensitive attention request")
    args = parser.parse_args(arguments)
    if not args.message.strip():
        parser.error("the attention message must not be empty")
    try:
        result = speak(args.message)
    except SpeechError as error:
        print(str(error), file=sys.stderr)
        return 1
    print(json.dumps(result))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
