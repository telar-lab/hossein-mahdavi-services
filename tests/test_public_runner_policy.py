import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WORKFLOWS = (
    ".github/workflows/docs-quality.yml",
    ".github/workflows/web-quality.yml",
    ".github/workflows/browser-quality.yml",
)


class PublicRepositoryRunnerPolicyTests(unittest.TestCase):
    def test_every_project_workflow_uses_github_hosted_runner(self):
        for relative_path in WORKFLOWS:
            with self.subTest(workflow=relative_path):
                workflow = (ROOT / relative_path).read_text(encoding="utf-8")
                self.assertRegex(
                    workflow,
                    r"(?m)^\s*runs-on:\s*ubuntu-24\.04\s*$",
                )
                self.assertNotIn("self-hosted", workflow)
                self.assertNotIn("linux-ci", workflow)
                self.assertNotIn("hossein-mahdavi-services]", workflow)

    def test_every_project_workflow_keeps_read_only_repository_permissions(self):
        for relative_path in WORKFLOWS:
            with self.subTest(workflow=relative_path):
                workflow = (ROOT / relative_path).read_text(encoding="utf-8")
                self.assertRegex(
                    workflow,
                    r"(?ms)^permissions:\s*\n\s+contents:\s*read\s*$",
                )


if __name__ == "__main__":
    unittest.main()
