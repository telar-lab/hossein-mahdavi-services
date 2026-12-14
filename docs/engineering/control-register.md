# Project Control Register — HM-SERVICE-001

**Reviewed:** 2026-12-14  
**Central baseline:** Engineering System v1.0.0 — `66d6cc02784a8145c165dcae26908dd74da2dedc`  
**Status:** PARTIAL — controls mapped; many operational controls are not yet implemented or verified.

The canonical, per-control applicability/status/evidence/owner/next-action mapping is maintained in [Engineering System Adoption and Project Control Map](ENGINEERING-SYSTEM-ADOPTION-AND-CONTROL-MAP-2026-12-14.md). This register is the navigation and current summary; do not create competing control lists in Issues or chat.

## Current control posture

| Control family | Current posture | Required next action |
|---|---|---|
| GOV-01…08 | PARTIAL | Verify named project/client authority; maintain risk, traceability and independent audit evidence. |
| DATA-01 / SEC-01…04 | BLOCKED / PARTIAL / NOT VERIFIED | Complete data inventory, ownership, retention, threat review, access controls and vulnerability process before backend build. |
| ARC-01 / ARC-02 | ADR IMPLEMENTED; R2 DESIGN BLOCKED | Preserve ADR-0001; close Issue #42 and complete API/DB/auth/upload failure and threat review. |
| DEV-01…05 | PARTIAL / BLOCKED / NOT VERIFIED | Keep Issue→Branch→PR; obtain independent review and exact-head executable CI evidence. |
| QA-01…04 | PARTIAL / NOT VERIFIED | Tie acceptance and regression tests to exact SHA; no PASS without execution. |
| UX-01…10 | PARTIAL / BLOCKED / NOT VERIFIED | G4 design handoff remains blocked; complete responsive, accessibility, state and visual verification. |
| DOC-01…02 | PARTIAL | Maintain profile, registers, event log and handoff; name operational runbook owner before operation. |
| OPS-01…05 | BLOCKED / NOT VERIFIED / NOT TRIGGERED | Release, backup/restore, monitoring, incident and operational-readiness evidence remain open. |
| DEL-01…02 | PARTIAL / NOT READY | Keep signed scope/change control; complete customer handover only at contractual handoff. |
| AI-01…03 | NOT APPLICABLE to Phase 1 | Reassess only after an approved scope change. |

## Evidence rules

- Every Verified control must cite source, exact SHA/version, environment, date, result and owner.
- Implemented is not Verified. Documentation alone does not prove runtime enforcement.
- Not Applicable requires rationale and authorized approval.
- Exceptions require risk owner, mitigation, approver, scope and expiry.
- GitHub Free/private branch controls are manual compensating controls, not native enforcement.
- Current exact-head Actions runner failures with no executable steps/logs are BLOCKED / NOT VERIFIED, not PASS and not proof of an application defect.

## Review

Review applicable controls on each PR/release, dependencies monthly, and the complete register quarterly or after material architecture, data, security, hosting or incident changes.
