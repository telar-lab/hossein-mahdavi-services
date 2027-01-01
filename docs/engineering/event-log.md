# Engineering Event Log — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Log owner: Project Lead / Documentation Owner to be confirmed
Timezone: UTC unless otherwise stated.

Append material events. Do not silently rewrite history; corrections must identify the superseded entry.

| Date | Actor | Event type | Issue / PR / ADR | Branch / SHA / Environment | Evidence | Outcome / follow-up |
|---|---|---|---|---|---|---|
| 2026-12-12 | Engineering reviewer | Audit | Engineering System adoption baseline | main at c9b5959aa74319f3e535bcc4b1a6d50b6081d6fa | GitHub branch API and repository tree | Confirmed documentation-first main, open PR inventory, no project-local adoption registers in the expected locations; baseline outcome PARTIAL |
| 2026-12-12 | Engineering reviewer | Merge / architecture baseline | PR #37; ADR-0001; Issue #36 | PR head 801d4fe87345cf8c6966e64db3c01c8072e3dd01; merge SHA 1220bf834439c275330ee4f72526fd88bbd9048a | Exact-head Documentation quality run #48833900582 SUCCESS; post-merge run #48964568665 SUCCESS | Approved Phase 1 architecture ADR and documentation CI are now on main; branch protection remains disabled |
| 2026-12-12 | Engineering reviewer | CI verification | PR #45 / Issue #44 | PR head 4676b33f0aabbeacb82118ca68beee6a45ae6b87 | Web Quality run #48950483920 SUCCESS | Frontend foundation validates on its exact head; PR remains Draft/open/unmerged; no package-lock, browser QA, backend, Staging or Production evidence |
| 2026-12-12 | Engineering reviewer | Adoption record | Engineering System v1.0.0 | Candidate branch docs/engineering-system-adoption-hm-service-001 | Central immutable baseline 66d6cc02784a8145c165dcae26908dd74da2dedc | Project Profile, control/dependency registers, event log and handoff prepared in this adoption PR; do not mark adopted until reviewed/merged and baseline audit refreshed |

## Data handling

Do not record secret values, access tokens, private keys, payment credentials, session cookies or unnecessary personal/customer data. Record secure reference locations and owners only.

| 2026-12-12 | Engineering reviewer | Merge / project adoption | Issue / PR #46 | PR head dd138495cc6ba16b2e920366fd503f4ff8bfbfc5; merge SHA / main 2ef150310348c7b585989d79f9edb0cfd68868ef | Exact-head Documentation integrity run #48964921908 SUCCESS; post-merge run #48965037651 SUCCESS | Project Engineering Profile, Control Register, Dependency Register, Event Log, Current Handoff and docs index merged. Adoption records are canonical; conformance remains PARTIAL and unverified controls/blockers remain open. |
| 2026-12-21 | Engineering agent | CI routing / runner verification | PR #61 / Issue #36 | Branch `ci/docs-quality-self-hosted-2026-12-21`; workflow commit e35d75537f75abfa764683a1ab0f494f874befab | Exact-head Documentation integrity run #50778117306 SUCCESS on `msi-wsl-hossein-mahdavi-services` (runner ID 21), 10:14:39Z-10:16:41Z; workflow YAML parsed; runner unit active/enabled | PR open/unmerged: routes documentation CI to shared labels `self-hosted`, `linux-ci`, `hossein-mahdavi-services`. Main remains on GitHub-hosted Ubuntu until owner approves merge; Mac runner parity and Otragh label alignment pending. |

| 2027-01-01 | Engineering reviewer | CI policy correction | Issue #36 / PR #121 / POL-19 GHU-11 | Branch `ci/pol19-github-hosted-docs-quality-2027-01-01`; main baseline `a03d92bcb0641ef04a9918cb415603df199d483a` | Audit found Documentation Quality workflow using self-hosted labels despite project AGENTS.md and POL-19 v1.1.0 requiring GitHub-hosted runners only. Run #53159728984 for PR #120 queued with runner_id=0. PR #121 changes runner to ubuntu-24.04 and records usage. | IN REVIEW; preserve all validator steps; re-run exact-head CI on GitHub-hosted runner. |

| 2027-01-01 | Engineering reviewer | POL-21 local adoption | Engineering System Issue #58 / PR #122 | Branch `docs/pol21-adoption-rebased-2027-01-01`; main base `3a8a08e9607aecaf4f9dddcae3457be5d4bfd141` | Rebased company project-operations adoption on current main after GitHub-hosted CI correction; project instructions, profile and handoff now reference POL-21 and Company Portfolio. | IN REVIEW; exact-head GitHub-hosted Documentation Quality required. |

| 2027-01-01 | Engineering reviewer | ACDP-01 / POL-20 v1.1.0 adoption | Central Engineering System Issue #60 / PR #123 | Merge SHA 69f6ad99eab9cff51542949d2a88eb9dc8f59f13 | Exact-head Documentation Quality #53161040864 PASS; post-merge Documentation Quality #53161222662 PASS on GitHub-hosted ubuntu-24.04 | Local agent instructions, profile, handoff, docs index and control register updated for continuous work selection and resumable exact-SHA checkpoints. Documentation adoption complete; overall conformance remains PARTIAL; no client or release authority changed. |
