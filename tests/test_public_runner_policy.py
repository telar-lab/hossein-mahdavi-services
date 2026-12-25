import unittest
from pathlib import Path


class PublicRepositoryRunnerPolicyTests(unittest.TestCase):
    def test_documentation_quality_uses_github_hosted_runner(self):
        workflow = (
            Path(__file__).resolve().parents[1]
            / ".github"
            / "workflows"
            / "docs-quality.yml"
        ).read_text(encoding="utf-8")

        self.assertRegex(
            workflow,
            r"(?m)^\s*runs-on:\s*ubuntu-24\.04\s*$",
        )
        self.assertNotRegex(
            workflow,
            r"(?m)^\s*-\s*self-hosted\s*$",
        )
        self.assertNotRegex(
            workflow,
            r"(?m)^\s*-\s*(linux-ci|hossein-mahdavi-services)\s*$",
        )

    def test_workflow_keeps_read_only_repository_permissions(self):
        workflow = (
            Path(__file__).resolve().parents[1]
            / ".github"
            / "workflows"
            / "docs-quality.yml"
        ).read_text(encoding="utf-8")

        self.assertRegex(workflow, r"(?ms)^permissions:\s*\n\s+contents:\s*read\s*$")


if __name__ == "__main__":
    unittest.main()
