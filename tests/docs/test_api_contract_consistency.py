from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs" / "06-api"


class ApiContractConsistencyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.inventory = (DOCS / "PHASE-1-ADMIN-API-OPERATION-INVENTORY.md").read_text(encoding="utf-8")
        cls.field_contract = (DOCS / "PHASE-1-API-FIELD-CONTRACT-REGISTER.md").read_text(encoding="utf-8")
        cls.api_contract = (DOCS / "API-CONTRACT.md").read_text(encoding="utf-8")
        cls.openapi = (DOCS / "OPENAPI-CONTRACT-COVERAGE.md").read_text(encoding="utf-8")

    def test_admin_notes_are_resolved_as_out_of_scope_not_an_open_conflict(self):
        self.assertIn("Internal admin notes — resolved for the Phase 1 baseline", self.inventory)
        self.assertNotIn("Internal admin notes — unresolved conflict", self.inventory)
        self.assertNotIn("Decision needed: exclude general notes", self.inventory)

    def test_inventory_has_no_orphaned_duplicate_contract_gate(self):
        self.assertEqual(self.inventory.count("7. Exact OpenAPI response/error schemas, endpoint-specific HTTP mapping and executable contract tests."), 1)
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


if __name__ == "__main__":
    unittest.main()
