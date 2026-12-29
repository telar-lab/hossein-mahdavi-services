# Vercel Deployment Approval Policy

**Project:** HM-SERVICE-001 — Dama Gostar  
**Effective date:** 2026-12-26  
**Owner:** Project owner  
**Status:** Mandatory project control

## Rule

No new Vercel Preview or Production deployment may be initiated without explicit owner approval for the exact project, commit SHA, target environment and action. This applies to manual API/CLI deployment calls and to Git pushes or pull-request updates that can trigger Vercel Git integration.

Before pushing to a Vercel-connected branch, the operator must establish that automatic deployment is safely suppressed. If that cannot be established, stop and obtain explicit approval before pushing. Do not assume that a feature branch, draft PR, CI-only change or documentation-only commit is exempt.

Read-only inspection of existing deployments, project settings, aliases and logs is allowed. Read-only inspection does not authorize deployment, promotion, rollback, alias changes, DNS changes or project-setting mutation.

Project settings, Production branch, deployment policy, aliases, domains and DNS require separate explicit approval. Merge and Production release remain separate approval gates.

GitHub Actions Web/Browser/Documentation checks are CI evidence only. They are not Vercel deployments, Staging, Production, public publication or release evidence.

## Narrow authorization recorded 2026-12-26

The owner explicitly authorized a single Vercel project-setting change solely to disable automatic Preview deployments for the existing project hossein-mahdavi-services.

- Project: hossein-mahdavi-services (prj_Rmswmzi2BKu146liqBVewDAjQXxl)
- Requested setting: previewDeploymentsDisabled=true
- Vercel project-update API: accepted successfully.
- Read-back limitation: the available project read endpoint does not return this setting, so the exact flag could not be independently read back through the current integration.
- No deployment was initiated by this settings change.
- This narrow authorization does not authorize any Preview/Production deployment, alias/DNS change, merge, Production release or any additional Vercel setting change.

Until the setting is independently verifiable or a future authorized workflow proves otherwise, operators must continue to treat Git pushes as deployment-affecting and verify that no deployment is created after a push.

## Required release checklist

1. Confirm the exact project and Git branch.
2. Confirm explicit owner approval for the exact target environment and SHA.
3. For any push to a connected branch, verify deployment suppression first; otherwise stop.
4. Keep GitHub Actions CI results separate from Vercel deployment status.
5. Record deployment IDs and URLs only when a deployment was actually created and verified.
6. Never promote, alias, merge or publish without the separate approval required for that action.
