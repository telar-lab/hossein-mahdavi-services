# Dependency and Blocker Register — HM-SERVICE-001

Repository: telar-lab/hossein-mahdavi-services
Owner: Project Lead / Technical Lead to be confirmed
Last reviewed: 2026-12-12
Overall: Material blockers remain; no Production readiness claim.

| ID | Dependency / blocker | Category | Affected scope | Owner | Status | Impact / risk | Unblock condition | Evidence |
|---|---|---|---|---|---|---|---|---|
| DEP-001 | Client decision authority and project role map not verified against signed agreement | Customer / Governance | All client acceptance, content publication, data and release decisions | Company Owner + Client | Open | High governance / contractual uncertainty | Verify signed agreement and record named business owner, approver, technical owner, data owner and support contact | Project Profile; Issue #42 |
| DEP-002 | Visual design handoff and UX audit remain open | Design / PR | Final visual tokens, component states, responsive/accessibility acceptance | Product + Design Owner | In Progress | Medium; frontend visual system provisional | Review and complete Issue #35 and PR #38; resolve palette, typography/license and contrast findings | Issue #35; PR #38 |
| DEP-003 | DB/API/privacy/security contracts contain unresolved decisions | API / Data / Security / Customer | Request status, preferred contact, uploads, auth topology, retention, OpenAPI and operational controls | Product Owner + Technical Owner + Client | Open / Blocking | R2; blocks backend, migrations, auth and live intake | Complete Issue #42 and review PR #43; obtain explicit owner/client decisions for policy-dependent items | Issue #42; PR #43 |
| DEP-004 | Client content/asset approvals are recorded in open PRs, not yet canonical on main | Customer Content / PR | Published phone, hours, service areas, brand assets and content | Client approver + Product Owner | In Progress | Medium; avoid publishing from unmerged branches | Review and merge PR #32, #34 and stacked PR #41 in dependency order after exact-head checks | PR #32, #34, #41 |
| DEP-005 | Frontend foundation PR #45 is Draft/open and lacks lockfile | Code / Dependency / CI | Public website application foundation | Frontend Owner | In Progress | Medium; dependency install is not deterministic | Correct stale PR validation report; generate and commit package-lock.json; use npm ci; rerun exact-head Web Quality; complete required UX QA | Issue #44; PR #45 |
| DEP-006 | GitHub main branch protection is disabled | Access / Platform | Merge enforcement | Repository Admin / Company Owner | Open | High governance risk; checks do not block merges technically | Verify plan/permissions and configure available ruleset/protection; re-read GitHub API and record actual enforcement. Until then follow manual PR/review/exact-SHA CI gate | Issue #33; main.protected=false |
| DEP-007 | Purchased AzarOnline hosting plan and exact runtime capabilities unverified | Hosting / Runtime | Deployment, Next.js runtime, Laravel/PHP, DB, uploads, workers, cron, storage | Client / Operations Owner | Open / Blocking for deployment | High deployment risk | Obtain plan name/specs or control-panel/provider evidence; verify Node/PHP/MySQL/extensions/process model/SSH/Composer/storage/SSL/backup/cron | Implementation readiness doc |
| DEP-008 | Domain, DNS, SSL and ownership not verified | Access / DNS | Public staging/production origin and Sanctum topology | Client / Domain Owner | Open | High for deployment and auth-origin design | Verify domain registrant/account ownership, DNS access and TLS control; no DNS changes without exact approval | Issue #42 |
| DEP-009 | Application CI is not fully integrated on main | CI / PR | Frontend, backend, database, API and security validation | Technical Owner | In Progress | Medium/high; only docs CI is on main | After approved frontend PR is merged, ensure Web Quality runs on main; add Laravel/PHP/MySQL/API/security tests when backend source is introduced | PR #37; PR #45 |
| DEP-010 | Main Project Status and Document Transfer Register are not yet fully reconciled with all current open approvals and implementation evidence | Documentation | Portfolio/project status and handoff | Documentation Owner | In Progress | Medium; stale statements may mislead agents | Reconcile after dependency PRs land; keep dated snapshots and avoid claiming unmerged changes as canonical | PR #37; PR #40; PR #45 |
| DEP-011 | Admin authentication, private attachment access and operational security are not implemented | Security / Application | Admin and request workflow | Technical Owner | Blocked by DEP-003 | R2 | Complete contracts, threat review, implementation, tests and Staging evidence | Issue #42 / PR #43 |
| DEP-012 | Backup, restore, monitoring, incident and support ownership are not established | Operations | Staging/Production operation | System Owner / Client | Open | High before release | Name owners, define RPO/RTO only if agreed, configure monitoring/backups and run a restore exercise before Production | Engineering delivery baseline |

| DEP-013 | Public-repository CI still has a self-hosted runner reference on main | CI / Security | Documentation workflow and all future project CI | Technical Lead | Open / Blocking for untrusted public-fork PRs until PR #71 is integrated | High; untrusted fork code could be scheduled on persistent workstation infrastructure | Merge the reviewed PR #71 only after exact-head checks pass; keep every workflow on GitHub-hosted runners while public; require separate security qualification before any future self-hosted adoption | Issue #68; PR #71; base main SHA a03d92bcb0641ef04a9918cb415603df199d483a |

## Operating rules

- Acknowledgement is not resolution. Verify the unblock condition and retain evidence.
- Do not put credentials, tokens, customer records or restricted data in this register.
- A dependency may be resolved only when its stated condition is evidenced.
- Reassess affected risk classes when any blocker changes.
