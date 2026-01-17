# Security Policy

If you discover a security vulnerability, thank you — we take reports seriously.

## Reporting a Vulnerability (private)

- Preferred: use GitHub's private Security Advisory for this repository. Open:


  `https://github.com/DebaA17/inventoryHub/security/advisories/new`


- If you need to send sensitive details directly (stack traces, PoC, or credentials), please use a GitHub private Security Advisory or another private channel. You can import the project's PGP public key with the command below.

PGP public key (by fingerprint):

https://keys.openpgp.org/vks/v1/by-fingerprint/B521D1095C63E077EAE854E96805708F78A19272

Import command:

```bash
# import the public key
curl -s "https://keys.openpgp.org/vks/v1/by-fingerprint/B521D1095C63E077EAE854E96805708F78A19272" | gpg --import
```

## What to include in your report

- Repository and component (front-end, server, DB, etc.)
- Clear, minimal steps to reproduce
- Expected vs actual behaviour
- Impact and scope (data exposure, privilege escalation, RCE, etc.)
- PoC or sample code if available
- Your contact details and whether you are okay with being contacted for follow-up

## Response time

We will acknowledge receipt within 3 business days and provide updates as we triage and fix confirmed issues.

## Public disclosure

Do not publicly disclose vulnerabilities before a fix is available unless you have explicit permission from the maintainers.

