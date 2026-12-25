import re
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
WORKFLOW_DIR = ROOT / ".github" / "workflows"
WORKFLOWS = tuple(
    sorted(
        (*WORKFLOW_DIR.glob("*.yml"), *WORKFLOW_DIR.glob("*.yaml")),
        key=lambda path: path.as_posix(),
    )
)


class PublicRepositoryRunnerPolicyTests(unittest.TestCase):
    def test_all_active_workflow_files_are_discovered(self):
        self.assertTrue(WORKFLOWS, "No GitHub Actions workflow files were discovered.")

    def test_every_project_workflow_uses_only_github_hosted_ubuntu_runners(self):
        for path in WORKFLOWS:
            with self.subTest(workflow=path.relative_to(ROOT).as_posix()):
                workflow = path.read_text(encoding="utf-8")
                runner_targets = re.findall(
                    r"(?m)^\\s*runs-on:\\s*(.*?)\\s*$",
                    workflow,
                )
                self.assertTrue(
                    runner_targets,
                    f"{path.relative_to(ROOT)} has no explicit runner target.",
                )
                self.assertTrue(
                    all(target == "ubuntu-24.04" for target in runner_targets),
                    f"{path.relative_to(ROOT)} must use ubuntu-24.04 for every job; "
                    f"found {runner_targets!r}.",
                )
                self.assertNotRegex(workflow.lower(), r"\\bself-hosted\\b")
                self.assertNotIn("linux-ci", workflow)
                self.assertNotIn("hossein-mahdavi-services]", workflow)

    def test_every_project_workflow_keeps_read_only_repository_permissions(self):
        for path in WORKFLOWS:
            with self.subTest(workflow=path.relative_to(ROOT).as_posix()):
                workflow = path.read_text(encoding="utf-8")
                self.assertRegex(
                    workflow,
                    r"(?ms)^permissions:\\s*\\n\\s+contents:\\s*read\\s*$",
                )


if __name__ == "__main__":
    unittest.main()
