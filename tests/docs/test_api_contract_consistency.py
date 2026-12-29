from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs" / "06-api"
ARCHITECTURE = ROOT / "docs" / "04-architecture"


class ApiContractConsistencyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.inventory = (DOCS / "PHASE-1-ADMIN-API-OPERATION-INVENTORY.md").read_text(encoding="utf-8")
        cls.field_contract = (DOCS / "PHASE-1-API-FIELD-CONTRACT-REGISTER.md").read_text(encoding="utf-8")
        cls.api_contract = (DOCS / "API-CONTRACT.md").read_text(encoding="utf-8")
        cls.database = (ROOT / "docs" / "05-database" / "DATABASE-DESIGN.md").read_text(encoding="utf-8")
        cls.openapi = (DOCS / "OPENAPI-CONTRACT-COVERAGE.md").read_text(encoding="utf-8")
        cls.decision_register = (ARCHITECTURE / "PHASE-1-CONTRACT-DECISION-REGISTER.md").read_text(encoding="utf-8")
        cls.client_decision_pack = (ARCHITECTURE / "PHASE-1-CLIENT-DECISION-REQUEST-2026-12-14.md").read_text(encoding="utf-8")
        cls.conflict_reconciliation = (ARCHITECTURE / "CONTRACT-CONFLICT-RECONCILIATION-2026-12-14.md").read_text(encoding="utf-8")


    def test_contract_matrix_ids_are_unique_and_admin_request_suites_are_distinct(self):
        import re

        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        ids = re.findall(r"^\\|\\s*([A-Z]+(?:-[A-Z]+)?-\\d{3})\\s*\\|", matrix, flags=re.MULTILINE)
        self.assertEqual(len(ids), len(set(ids)))
        self.assertIn("ADM-REQ-001", matrix)
        self.assertIn("ADM-REQ-002", matrix)
        self.assertIn("REQ-015", matrix)
        self.assertIn("REQ-016", matrix)
        self.assertIn("ADM-REQ-001", self.inventory)
        self.assertIn("ADM-REQ-002", self.inventory)

    def test_admin_notes_are_resolved_as_out_of_scope_not_an_open_conflict(self):
        self.assertIn("Internal admin notes — resolved for the Phase 1 baseline", self.inventory)
        self.assertNotIn("Internal admin notes — unresolved conflict", self.inventory)
        self.assertNotIn("Decision needed: exclude general notes", self.inventory)

    def test_admin_notes_exclusion_is_not_misrepresented_as_a_pending_phase1_decision(self):
        self.assertIn("RESOLVED for the Phase 1 baseline", self.decision_register)
        self.assertIn("General mutable admin notes are excluded from Phase 1", self.openapi)
        self.assertIn("not a pending Phase 1 decision", self.client_decision_pack)
        self.assertIn("No Phase 1 admin-notes decision remains open", self.conflict_reconciliation)
        self.assertNotIn("General admin notes |  | Pending", self.client_decision_pack)
        self.assertNotIn("admin notes remain disabled pending explicit approval", self.decision_register)

    def test_inventory_has_no_orphaned_duplicate_contract_gate(self):
        self.assertEqual(self.inventory.count("7. Remaining Phase 1 OpenAPI response/error schemas, endpoint-specific HTTP mapping and executable runtime contract tests."), 1)
        self.assertNotIn("\n9. Exact OpenAPI response/error schemas and executable contract tests.", self.inventory)

    def test_success_and_pagination_conventions_match_across_contract_documents(self):
        self.assertIn("required typed", self.field_contract)
        self.assertIn("required when a success body is returned", self.api_contract)
        self.assertIn("required typed", self.openapi)
        for document in (self.field_contract, self.api_contract, self.openapi):
            self.assertIn("meta.pagination", document)
            self.assertIn("page", document)
        self.assertIn("default 1", self.field_contract)
        self.assertIn("per_page", self.field_contract)
        self.assertIn("page=1", self.api_contract)
        self.assertIn("page=1", self.openapi)
        self.assertNotIn("CON-01 through CON-06 are recorded as unresolved", self.openapi)
        self.assertIn("canonical machine status values are resolved", self.openapi)

    def test_query_and_malformed_request_error_codes_are_consistent(self):
        for document in (self.field_contract, self.api_contract, self.openapi):
            self.assertIn("INVALID_QUERY_PARAMETER", document)
            self.assertIn("MALFORMED_REQUEST", document)
            self.assertIn("VALIDATION_ERROR", document)
        self.assertIn("INVALID_QUERY_PARAMETER", self.api_contract)
        self.assertIn("(422)", self.api_contract)
        self.assertIn("MALFORMED_REQUEST", self.api_contract)
        self.assertIn("(400)", self.api_contract)

    def test_supplemental_media_rows_remain_in_the_openapi_table(self):
        self.assertNotRegex(
            self.openapi,
            r"\| Candidate admin operations[^\n]*\n\n+\| POST",
        )
        self.assertEqual(
            self.openapi.count("Do not expose stack traces, SQL details, storage paths, secrets, session values or private attachment URLs."),
            1,
        )


    def test_customer_request_attachments_are_excluded_from_phase1_across_contracts(self):
        self.assertIn("Customer request attachments are excluded from Phase 1", self.database)
        self.assertIn("Customer request-image attachments are excluded from Phase 1", self.api_contract)
        self.assertIn("Customer request-image attachments are excluded from Phase 1", self.openapi)
        self.assertIn("Customer request attachments are excluded from Phase 1", self.field_contract)
        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        self.assertIn("MED-001–009 are retired historical IDs", matrix)
        self.assertIn("Customer request-image uploads and all request-attachment delivery are excluded from Phase 1", matrix)
        self.assertNotIn("unless explicitly owner-approved", matrix)
        self.assertNotIn("unless owner-approved", matrix)
        self.assertNotIn("- `attachments[]`", self.field_contract.split("### 3.3 Admin request detail DTO", 1)[1].split("### 3.4", 1)[0])

    def test_decision_register_does_not_reintroduce_request_upload_defaults(self):
        self.assertIn("Customer request-image uploads are excluded from Phase 1", self.decision_register)
        self.assertIn("Any future reintroduction requires a formal phase/scope change", self.decision_register)
        self.assertNotIn("shared provisional upload policy", self.decision_register)
        self.assertNotIn("Public confirmation of the provisional image upload limits", self.decision_register)

    def test_openapi_upload_tests_are_conditional_on_approved_enabled_operations(self):
        self.assertIn("only for enabled admin/content-media upload operations backed by verified host/private-storage evidence", self.openapi)
        self.assertIn("customer request-image uploads are excluded from Phase 1", self.openapi)

    def test_multipart_transport_is_not_implied_for_customer_request_images(self):
        self.assertIn("Multipart/form-data is scoped to explicitly approved upload operations", self.openapi)
        self.assertIn("Customer request-image attachments are excluded from Phase 1", self.openapi)
        self.assertNotIn("multipart/form-data is the current preferred initial upload proposal", self.openapi)
        self.assertNotIn("direct multipart as the initial preferred path", self.openapi)
        self.assertIn("POST `/api/v1/admin/media`", self.openapi)
        self.assertIn("request attachments excluded", self.openapi)

    def test_upload_decision_register_and_database_acceptance_do_not_assume_uploads(self):
        self.assertIn("Customer request-image uploads are excluded from Phase 1", self.decision_register)
        self.assertIn("Historical JPEG/PNG/WebP, 5 MB/image and max-three values are unapproved proposals only", self.decision_register)
        self.assertNotIn("direct multipart preference", self.decision_register)
        self.assertNotIn("direct multipart as preferred initial upload transport", self.decision_register)
        self.assertIn("Customer request attachments are excluded from Phase 1", self.database)
        self.assertNotIn("if private request attachments are separately owner-approved", self.database)

    def test_openapi_and_api_contract_have_no_stale_request_upload_defaults(self):
        self.assertNotIn("API now prefers direct multipart", self.openapi)
        self.assertNotIn("shared provisional JPEG/PNG/WebP", self.openapi)
        self.assertIn("Customer request-image upload scope/limits", self.openapi)
        self.assertIn("Excluded from Phase 1", self.openapi)
        self.assertIn("No request-image transport, fields or file limits exist in Phase 1", self.openapi)
        self.assertIn("private request-attachment operations are excluded from Phase 1", self.api_contract)
        self.assertNotIn("media supports scoped content upload/attach/delivery and private request attachment reads", self.api_contract)

    def test_client_decision_pack_does_not_present_stale_upload_proposal(self):
        self.assertIn("Customer image uploads — excluded by default", self.client_decision_pack)
        self.assertIn("no customer request-image uploads", self.client_decision_pack)
        self.assertIn("No transport is preferred or selected", self.client_decision_pack)
        self.assertIn("Historical values discussed in earlier drafts", self.client_decision_pack)
        self.assertNotIn("Direct multipart is the preferred initial transport", self.client_decision_pack)
        self.assertNotIn("Current shared PRD/Security proposal", self.client_decision_pack)

    def test_history_actor_and_atomic_concurrency_invariants_are_not_overstated(self):
        self.assertIn("actor_type enum(system, admin) NOT NULL", self.database)
        self.assertIn("Initial new event actor_type=system", self.database)
        self.assertIn("stale updates cannot overwrite newer status", self.database)
        self.assertIn("history-write failure rolls back the status change", self.api_contract)
        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        self.assertIn("ST-010", matrix)
        self.assertIn("actor_type=system", matrix)
        self.assertIn("actor_user_id FK SET NULL", matrix)


    def test_api_contract_does_not_publish_unapproved_customer_upload_limits_or_transport(self):
        attachments = self.api_contract.split("### Customer request attachments — excluded from Phase 1", 1)[1].split("\n## 6.", 1)[0]
        self.assertIn("excluded from Phase 1", attachments)
        self.assertIn("No customer-request file type, count, per-file limit, total-body limit or transport is selected", attachments)
        self.assertIn("unapproved proposals only", attachments)
        self.assertNotIn("Direct multipart may be selected", attachments)
        self.assertNotIn("are provisional proposals only; verify", attachments)

    def test_idempotency_contract_covers_payload_fingerprint_concurrency_and_retention_boundary(self):
        self.assertIn("HMAC-SHA-256 fingerprint of the canonical normalized, allowlisted payload using a server-side secret", self.api_contract)
        self.assertIn("concurrent same-key submissions", self.api_contract)
        self.assertIn("re-read the committed record and compare fingerprints", self.api_contract)
        self.assertIn("after an approved purge, no replay/duplicate-prevention guarantee is claimed", self.api_contract)
        self.assertIn("minimal non-PII tombstone", self.api_contract)


    def test_idempotency_fingerprint_is_represented_across_database_and_openapi_contracts(self):
        self.assertIn("idempotency_payload_fingerprint", self.database)
        self.assertIn("idempotency_fingerprint_version", self.database)
        self.assertIn("versioned HMAC-SHA-256 fingerprint of the canonical normalized allowlisted payload using a server-side secret", self.openapi)
        self.assertIn("Concurrent same-key submissions must converge on one request", self.openapi)
        self.assertIn("versioned HMAC-SHA-256 fingerprint", self.decision_register)

    def test_handoff_does_not_keep_superseded_upload_or_admin_notes_decisions(self):
        current = (ROOT / "docs" / "handoff" / "current.md").read_text(encoding="utf-8")
        self.assertIn("Customer request-image uploads are excluded from Phase 1", current)
        self.assertIn("General mutable admin notes are resolved as excluded from Phase 1", current)
        self.assertNotIn("Direct multipart is preferred only if host request-size constraints support it.", current)
        self.assertNotIn("General admin-note inclusion and, if included", current)
        self.assertIn("Any future reintroduction is a formal phase/scope change", current)

    def test_history_actor_foreign_key_preserves_events_after_account_deactivation(self):
        fk = (ROOT / "docs" / "05-database" / "FOREIGN-KEY-AND-DELETE-MATRIX.md").read_text(encoding="utf-8")
        self.assertIn("request_status_histories.actor_user_id", fk)
        self.assertIn("SET NULL; preserve a non-PII actor_type and immutable role-label snapshot", fk)
        self.assertIn("Deactivation revokes sessions but preserves the user row/history", fk)


    def test_field_contract_and_test_matrix_keep_hmac_and_upload_boundary_aligned(self):
        self.assertIn("versioned HMAC-SHA-256 fingerprint", self.field_contract)
        self.assertIn("never store/log raw key, HMAC secret, fingerprint or request body", self.field_contract)
        self.assertIn("Historical JPEG/PNG/WebP, 5 MB per file and maximum 3 files are unapproved proposals only", self.field_contract)
        self.assertNotIn("max 5 MB each, max 3 remain provisional", self.field_contract)
        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        self.assertIn("versioned HMAC-SHA-256 fingerprint", matrix)
        self.assertIn("Customer request-image uploads and all request-attachment delivery are excluded from Phase 1", matrix)
        self.assertIn("MED-001–009 are retired historical IDs", matrix)

    def test_security_and_operations_matrix_cover_deactivation_recovery_and_sensitive_idempotency_logs(self):
        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        security = (ROOT / "docs" / "07-security" / "AUTHENTICATION-AND-SECURITY.md").read_text(encoding="utf-8")
        self.assertIn("AUTH-009", matrix)
        self.assertIn("OPS-009", matrix)
        self.assertIn("idempotency payload fingerprints", security)
        self.assertIn("all active sessions must be revoked", security)


    def test_non_guessable_request_reference_generation_and_disclosure_are_consistent(self):
        self.assertIn("request_reference (NOT NULL, unique, server-generated cryptographically random opaque reference", self.database)
        self.assertIn("for every accepted request", self.api_contract)
        self.assertIn("at least 128 bits of entropy", self.api_contract)
        self.assertIn("opaque reference is returned to the submitting customer", self.api_contract)
        self.assertIn("public lookup endpoint in Phase 1", self.api_contract)
        self.assertIn("Generate and persist a unique, cryptographically random non-guessable reference", self.openapi)
        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        self.assertIn("REQ-015", matrix)
        self.assertIn("accepted response/success screen and acceptance SMS", matrix)
        self.assertIn("Generation and customer disclosure are resolved", self.decision_register)

    def test_transactional_sms_architecture_is_reconciled_across_product_api_security_and_ux(self):
        architecture = (ARCHITECTURE / "PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md").read_text(encoding="utf-8")
        ux = (ROOT / "docs" / "02-ux" / "ADMIN-NOTIFICATIONS-SMS-UX-SPECIFICATION.md").read_text(encoding="utf-8")
        prd = (ROOT / "docs" / "01-product" / "PRD-BASELINE.md").read_text(encoding="utf-8")
        security = (ROOT / "docs" / "07-security" / "AUTHENTICATION-AND-SECURITY.md").read_text(encoding="utf-8")
        matrix = (DOCS / "PHASE-1-CONTRACT-TEST-MATRIX.md").read_text(encoding="utf-8")
        self.assertIn("request.accepted.customer", architecture)
        self.assertIn("notification_outbox", architecture)
        self.assertIn("No vendor is selected by this document", architecture)
        self.assertIn("SMS.ir is the preferred first integration target", architecture)
        self.assertIn("scheduled report polling", architecture)
        self.assertIn("DG-SMS-001", architecture)
        self.assertIn("marketing", architecture.lower())
        self.assertIn("transactional notification subsystem", prd)
        self.assertIn("Notifications & SMS", ux)
        self.assertIn("provider api credentials", security.lower())
        self.assertIn("SMS-027", matrix)
        self.assertIn("adminNotificationRetry", self.inventory)
        self.assertIn("notification_outbox", self.database)

    def test_sms_ir_is_a_preferred_target_not_a_claim_of_live_account_or_webhook(self):
        architecture = (ARCHITECTURE / "PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md").read_text(encoding="utf-8")
        self.assertIn("Preferred first integration target: SMS.ir", architecture)
        self.assertIn("not proof of a client account", architecture)
        self.assertIn("does not establish a delivery webhook", architecture)
        self.assertIn("No client account, sender line, plan or credentials are verified", (ROOT / "docs" / "handoff" / "current.md").read_text(encoding="utf-8"))

    def test_sms_templates_fit_provider_parameter_limit_and_avoid_unbounded_variables(self):
        architecture = (ARCHITECTURE / "PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md").read_text(encoding="utf-8")
        template_pack = architecture.split("## 10. Persian provider-panel template pack", 1)[1].split("## 11.", 1)[0]
        for template_id in ("DG-SMS-001", "DG-SMS-002", "DG-SMS-003", "DG-SMS-004", "DG-SMS-005", "DG-SMS-006", "DG-SMS-007"):
            self.assertIn(template_id, template_pack)
        self.assertIn("22-character Base58 request reference", template_pack)
        self.assertIn("at or below 25 characters for SMS.ir", template_pack)
        self.assertNotIn("{service}", template_pack)
        self.assertNotIn("{event}", template_pack)

    def test_sms_ir_delivery_is_polled_and_not_misrepresented_as_webhook_supported(self):
        architecture = (ARCHITECTURE / "PHASE-1-CUSTOMER-NOTIFICATIONS-SMS-ARCHITECTURE-2026-12-27.md").read_text(encoding="utf-8")
        self.assertIn("GET /v1/send/{messageId}", architecture)
        self.assertIn("GET /v1/send/pack/{packId}", architecture)
        self.assertIn("Sandbox API key", architecture)
        self.assertIn("does not establish a delivery webhook", architecture)
        self.assertIn("deliveryState", architecture)


if __name__ == "__main__":
    unittest.main()
