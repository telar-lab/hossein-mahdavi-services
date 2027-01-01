import "server-only";

/** Draft editorial routes are disabled in every deployed environment by default. */
export function isEditorialReviewPreviewEnabled(): boolean {
  return process.env.EDITORIAL_REVIEW_PREVIEW_ENABLED === "true";
}
