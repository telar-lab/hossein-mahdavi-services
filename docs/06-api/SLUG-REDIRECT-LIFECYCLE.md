# Slug Redirect Lifecycle — 2026-12-31

**Tracking:** Issue #112 / RED-005 / RED-006  
**Status:** Implementation contract; release acceptance remains separate.

## Invariants

1. Redirect identity is scoped by `resource_type` and `old_slug`; the database unique key is authoritative.
2. Redirects point directly to a stable `target_id`, never to another slug. Resolution is one hop and therefore does not build redirect chains.
3. Resolve a current published resource slug before looking up an old-slug redirect. A current slug always takes precedence over an alias.
4. A redirect is returned only when its target still exists and is publicly eligible: Service must be published and active; Article must be published with both current revision approvals; Portfolio must be published and have a publication timestamp not in the future.
5. Rename and redirect write occur in one database transaction. A failure to write either side rolls back both.
6. A rename to the same slug is a no-op and never creates a self-redirect.
7. A new current slug may not shadow a redirect owned by another resource of the same type. This is a conflict, not a silent overwrite.
8. A resource may reclaim one of its own old slugs. Its own redirect row is removed before the current slug is saved, preventing a current-slug/alias collision.
9. An old slug already assigned to another target cannot be reassigned to this resource.
10. Unpublishing or archiving a target does not redirect to non-public content; old slug requests return 404 until the target is publicly eligible again.

## Rename transaction

For each resource type (service, article, portfolio):
- lock the resource row;
- validate the new slug against the resource table;
- lock/check any redirect row for the new slug;
- if the redirect belongs to the same target, remove that alias; if it belongs to another target, return 409;
- create/update the old-slug redirect to the stable target ID;
- persist the resource's new slug;
- commit both writes together.

## Public resolution

- First query the current slug under the resource's public eligibility constraints.
- If found, return the resource normally.
- Otherwise query the redirect by resource type and old slug.
- Resolve its target by ID under the same public eligibility constraints.
- If the target is eligible, return 301 with a canonical Location for the target's current slug and `Cache-Control: no-store`; public eligibility can change after the response.
- If no redirect or no eligible target exists, return a non-cacheable 404 with `Cache-Control: no-store`.
- Never follow redirect rows recursively.

## Required regression coverage

- Service slug rename creates a redirect and old slug returns 301 only while the target is published and active.
- Portfolio slug rename creates a redirect and old slug returns 301 only while the target is published.
- Article slug rename remains atomic and only redirects after the new revision is approved and published.
- New slug collision with another resource's old-slug alias returns 409 and leaves the resource and redirect table unchanged.
- Reclaiming the same resource's old slug removes its obsolete alias and creates a direct alias for the newly vacated slug.
- Same-slug update creates no redirect.
- Unpublished, archived, inactive, deleted or future-dated targets return 404 through old slugs.
- No redirect chain, self-loop or cross-resource-type collision is followed.

This contract does not authorize public content, Staging, Production, media activation or deployment.