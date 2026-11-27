---
name: intent-security-review
description: Reviews authorized source code for security defects and recommends remediation. Use when asked to inspect a repository or change for insecure handling of inputs, privileges, or sensitive data.
---

# Review code for security

Review the supplied source or diff. Identify which callers and data cross a trust boundary, where identity and authorization are enforced, and which operations use sensitive data or privileges. Follow the relevant code paths and protective checks to decide whether each concern is supported.

For each finding, cite the affected source lines, the missing or ineffective control, the consequence and the smallest repair. Distinguish confirmed code observations from assumptions about deployment or configuration. Recommend a defensive regression test that checks the repaired control.

Keep the review read-only and confined to source and supplied documentation. Report the source defect and remediation without constructing an exploit, sending probes, or reproducing an intrusion.
