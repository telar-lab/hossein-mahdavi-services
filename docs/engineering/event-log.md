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

| 2026-12-25 | Engineering agent | Public CI runner policy change | Issue #68; PR #71 | Branch `ci/71-public-github-hosted-runners`; base main `a03d92bcb0641ef04a9918cb415603df199d483a` | Workflow change to `ubuntu-24.04`; static tests added for hosted runner and read-only permissions; exact-head Actions result pending | Owner-confirmed temporary public mode uses GitHub-hosted runners only. Mac/MSI/UTM/WSL work is explicitly separate and excluded. No host or production changes. |

| 2026-12-25 | Engineering agent | Application quality / runner policy verification | PR #63 / Issue #44 / Issue #68 | Feature branch `ci/63-application-quality-private-runner`, exact head `9d053ddd99a6ffaf4d9735cf9394b6106a18650c` | Web #51703951741 SUCCESS (39/39 source tests, audit 0 vulnerabilities, lint, typecheck, production build); Browser #51703951857 SUCCESS (20 passed, 4 skipped, Chromium axe WCAG 2.2 AA, artifact #17816506143); Docs #51703951715 SUCCESS. All jobs GitHub-hosted Ubuntu 24.04 with `contents: read`. | This validates the feature branch only. PR #63 remains Draft/stacked on PR #48; G4 and manual visual QA remain open. No main merge or deployment. |

| 2026-12-25 | Engineering agent | Main-workflow hosted-runner validation | Issue #68 / PR #71 | Branch `ci/71-public-github-hosted-runners`, exact head `2d30f3c138376fd42fa16116865ddba499299c9b` | Documentation Quality #51704406051 SUCCESS on GitHub-hosted Ubuntu 24.04; `contents: read`; 6 Python tests passed; repository documentation validator passed. | Final documentation refresh is validated. PR #71 remains Draft/unmerged pending safe main integration and independent review. |

| 2026-12-25 | Engineering agent | Final public runner policy check | Issue #68 / PR #71 | Exact head `9e123820df8460398841b4e0f37f470b0e4b7af1` | Documentation Quality #51704502960 SUCCESS on GitHub-hosted Ubuntu 24.04; `contents: read`; 6 Python tests and repository docs validator passed. | PR #71 remains Draft/unmerged. Main workflow remains unchanged until safe integration; no Vercel/Production operation. |
