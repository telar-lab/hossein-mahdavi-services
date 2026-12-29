import tempfile
import unittest
from pathlib import Path
from scripts.validate_docs import REQUIRED_FILES, validate

class ValidateDocsTests(unittest.TestCase):
    def make_root(self):
        self.temp = tempfile.TemporaryDirectory()
        root = Path(self.temp.name)
        for relative in REQUIRED_FILES:
            path = root / relative
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text("# Fixture\n", encoding="utf-8")
        return root

    def tearDown(self):
        if hasattr(self, "temp"):
            self.temp.cleanup()

    def test_accepts_complete_docs_and_valid_relative_link(self):
        root = self.make_root()
        (root / "README.md").write_text("[Project status](docs/00-project-overview/PROJECT-STATUS.md)\n", encoding="utf-8")
        self.assertEqual(validate(root), [])

    def test_reports_missing_required_document(self):
        root = self.make_root()
        (root / REQUIRED_FILES[0]).unlink()
        self.assertTrue(any("Missing required document" in e for e in validate(root)))

    def test_reports_broken_local_link(self):
        root = self.make_root()
        (root / "README.md").write_text("[Missing](docs/not-here.md)\n", encoding="utf-8")
        self.assertTrue(any("Broken local link" in e for e in validate(root)))

    def test_rejects_link_that_escapes_repository(self):
        root = self.make_root()
        (root / "README.md").write_text("[Outside](../outside.md)\n", encoding="utf-8")
        self.assertTrue(any("Link escapes repository" in e for e in validate(root)))

if __name__ == "__main__":
    unittest.main()
