from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[2]
THREAT = ROOT / "docs" / "07-security" / "PHASE-1-THREAT-MODEL.md"
SECURITY = ROOT / "docs" / "07-security" / "AUTHENTICATION-AND-SECURITY.md"
READINESS = ROOT / "docs" / "04-architecture" / "IMPLEMENTATION-READINESS-AND-HOSTING-GATES.md"


class Phase1ThreatModelTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.threat = THREAT.read_text(encoding="utf-8")
        cls.security = SECURITY.read_text(encoding="utf-8")
        cls.readiness = READINESS.read_text(encoding="utf-8")

    def test_threat_register_has_18_unique_entries(self):
        ids = re.findall(r"^\| (TH-\d{2}) \|", self.threat, flags=re.MULTILINE)
        self.assertEqual(len(ids), 18)
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(ids, [f"TH-{number:02d}" for number in range(1, 19)])

    def test_shared_host_cross_project_isolation_is_explicitly_a_production_gate(self):
        self.assertIn("same AzarOnline cPanel account/server", self.threat)
        self.assertIn("same Unix/cPanel identity", self.threat)
        self.assertIn("fail closed", self.threat)
        self.assertIn("shared-host security isolation gate", self.readiness)

    def test_runtime_and_penetration_test_evidence_are_not_overstated(self):
        self.assertIn("no runtime controls or penetration tests are claimed", self.threat)
        self.assertIn("does not claim that mitigations are implemented or tested", self.threat)

    def test_security_and_readiness_link_the_threat_model(self):
        self.assertIn("Phase 1 Threat Model", self.security)
        self.assertIn("Phase 1 Threat Model", self.readiness)

    def test_phase1_request_attachments_remain_excluded(self):
        self.assertIn("request attachment delivery are excluded from Phase 1", self.threat)


if __name__ == "__main__":
    unittest.main()
