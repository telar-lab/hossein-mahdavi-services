# AzarOnline Hosting Capability and Compatibility Register — 2026-12-29

**Status:** Non-secret capability snapshot / partial verification  
**Applies to:** Dama Gostar hosting planning only. Dama uses the same AzarOnline cPanel server as Otragh, but Dama must retain separate domain, database, app root, credentials, deployment state, private storage and runtime configuration. Otragh secrets, paths and credentials must never be copied.

## 1. Documented capabilities

| Capability | Recorded fact | Dama implication |
|---|---|---|
| Control panel | cPanel 136.0.28 | cPanel UI is the supported administration surface. |
| PHP | PHP 8.4 available | Laravel PHP 8.4 candidate aligns with the recorded host runtime. |
| Database | MySQL 8.0.34 | CI should include this exact minor version, not only a floating MySQL 8 tag. |
| Shell access | No usable SSH/Terminal | Do not depend on SSH, shell commands or server-side build tooling. |
| Git deployment | cPanel Git over HTTPS | Repository synchronization/deployment must use the supported cPanel Git workflow. |
| Scheduled jobs | cPanel cron supports a one-minute minimum interval | A Laravel scheduler command may be considered after Dama-specific verification; do not assume a persistent queue worker. |
| PHP memory | `memory_limit=128M` | Keep request/worker batches bounded; avoid heavy image processing on the host without measurement. |
| TLS | AutoSSL available | Certificate issuance capability is recorded; final Dama DNS/TLS configuration remains unverified. |
| File administration | cPanel File Manager available | Manual file inspection is possible, but private path and permission behavior must be proven. |
| Backups | Full and partial cPanel backups available | Availability is recorded; restore procedure, consistency, retention and recovery time remain unverified. |
| Build/dependencies | Builds and dependency resolution must run in GitHub Actions | Do not run Composer/npm builds on the cPanel host. |

## 2. Unverified capabilities — release blockers

| Capability | Required proof |
|---|---|
| Node.js and Passenger / Application Manager | Confirm Node version, app registration, startup command, environment injection, process lifecycle and logs. |
| Next.js SSR | Prove production SSR and static asset serving with the actual AzarOnline plan; no cPanel SSR assumption is allowed. |
| Persistent processes | Not assumed. Confirm whether any process remains alive and under what limits; current design must work without a persistent worker. |
| Cron execution | Although cPanel cron has a one-minute minimum, verify Dama's actual command path, PHP binary/version, environment, working directory, output/error handling and overlap protection. |
| Private storage | Verify a Dama-only directory outside the web document root, permissions, non-executable behavior, symlink restrictions and backup scope. |
| Upload limits | Verify PHP `upload_max_filesize`, `post_max_size`, web-server request-body limits and timeout behavior. |
| Image processing | Verify GD/Imagick or another approved library, supported codecs and memory behavior under the 128 MB PHP limit. |
| Backup/restore | Execute a controlled restore of Dama database and private files into an isolated recovery target; prove integrity and RPO/RTO. |
| Disk quota | Verify available and enforceable quota for database, private media, logs and backups. |
| Dama/Otragh isolation | Prove separate databases, app roots, credentials, private directories, environment variables, cron commands and backup scopes. |
| DNS/TLS finalization | Domain purchase is deferred; final DNS, AutoSSL issuance and HTTPS redirects remain release-stage tasks. |

## 3. Current architecture consequences

- Laravel/PHP 8.4 and MySQL 8.0.34 are the recorded host target. PR #89 CI is being pinned to MySQL 8.0.34 for compatibility evidence.
- Next.js SSR is not deployable to this host until Node.js/Passenger/SSR is proven. The public CMS code remains a candidate; no deployment is authorized.
- The notification worker is a bounded Artisan command, not a persistent worker. No cron entry is registered until Dama-specific execution is tested.
- Private media remains disabled until a private path outside the web root, permissions, symlink behavior, scan/processing capabilities and upload limits are verified.
- CI, Composer dependency resolution, frontend builds and tests remain in GitHub Actions.
- No host mutation, DNS change, upload, real SMS or production deployment is part of this register.

## 4. Verification protocol

1. Use only cPanel-supported UI and Git-over-HTTPS workflows; no SSH/Terminal assumption.
2. Record non-secret version/capability evidence and timestamp.
3. Prove Dama/Otragh isolation without exposing paths, credentials or account identifiers.
4. Test PHP/DB compatibility and memory constraints in CI before deployment.
5. Verify private storage, cron, restore and SSR in a controlled Staging environment.
6. Keep every unknown marked BLOCKED/UNVERIFIED until evidence exists.

**Overall host readiness:** PARTIAL. PHP/MySQL and basic cPanel capabilities are recorded; SSR, private media, cron execution, restore and isolation remain unverified.
