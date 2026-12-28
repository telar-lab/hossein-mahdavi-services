from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[2]
PRIVACY = ROOT / "docs" / "07-security" / "DATA-LIFECYCLE-AND-PRIVACY-CONTROLS.md"
SECURITY = ROOT / "docs" / "07-security" / "AUTHENTICATION-AND-SECURITY.md"
DATABASE = ROOT / "docs" / "05-database" / "DATABASE-DESIGN.md"
MATRIX = ROOT / "docs" / "06-api" / "PHASE-1-CONTRACT-TEST-MATRIX.md"


class DataLifecyclePrivacyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.privacy = PRIVACY.read_text(encoding="utf-8")
        cls.security = SECURITY.read_text(encoding="utf-8")
        cls.database = DATABASE.read_text(encoding="utf-8")
        cls.matrix = MATRIX.read_text(encoding="utf-8")

    def test_inventory_covers_all_phase1_sensitive_data_sets(self):
        for label in (
            "Public service request",
            "Request lifecycle history",
            "Idempotency metadata",
            "Administrator identity and session",
            "Transactional notification",
            "Provider attempt metadata",
            "Internal alert recipient",
            "Admin content media",
            "Application/security/audit logs",
            "Backups",
        ):
            with self.subTest(label=label):
                self.assertIn(label, self.privacy)

    def test_no_legal_basis_jurisdiction_or_retention_duration_is_invented(self):
        self.assertIn("legal basis, jurisdiction, retention periods", self.privacy)
        self.assertIn("No retention duration", self.privacy)
        self.assertIn("TBD", self.privacy)
        self.assertIn("not a legal opinion", self.privacy)

    def test_phase1_scope_keeps_request_attachments_and_marketing_excluded(self):
        self.assertIn("Customer request-image uploads and request attachment delivery are excluded from Phase 1", self.privacy)
        self.assertIn("A request phone number is not marketing consent", self.privacy)
        self.assertIn("Marketing, promotional/bulk sending", self.privacy)

    def test_deletion_and_backup_restore_consistency_are_explicit(self):
        self.assertIn("previously completed deletion/anonymization actions remain effective after restoring an older backup", self.privacy)
        self.assertIn("restore reconciliation reapplies completed deletion/anonymization", self.privacy)
        self.assertIn("legal hold", self.privacy.lower())

    def test_privacy_test_ids_are_unique_and_traceable(self):
        ids = re.findall(r"^\| (PRIV-\d{3}) \|", self.matrix, flags=re.MULTILINE)
        self.assertEqual(len(ids), 11)
        self.assertEqual(len(ids), len(set(ids)))
        for test_id in (f"PRIV-{number:03d}" for number in range(1, 12)):
            self.assertIn(test_id, self.matrix)
        self.assertIn("Data lifecycle and privacy control matrix", self.security)
        self.assertIn("Data lifecycle and privacy alignment", self.database)


if __name__ == "__main__":
    unittest.main()
