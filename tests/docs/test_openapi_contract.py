from pathlib import Path
import unittest

import yaml


ROOT = Path(__file__).resolve().parents[2]
SPEC_PATH = ROOT / "docs" / "06-api" / "openapi.yaml"


def local_refs(node):
    if isinstance(node, dict):
        ref = node.get("$ref")
        if isinstance(ref, str) and ref.startswith("#/"):
            yield ref
        for value in node.values():
            yield from local_refs(value)
    elif isinstance(node, list):
        for value in node:
            yield from local_refs(value)


def resolve_pointer(document, pointer):
    current = document
    for part in pointer.removeprefix("#/").split("/"):
        part = part.replace("~1", "/").replace("~0", "~")
        current = current[part]
    return current


class OpenApiContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.spec = yaml.safe_load(SPEC_PATH.read_text(encoding="utf-8"))

    def test_openapi_31_document_and_scoped_contract(self):
        self.assertEqual(self.spec["openapi"], "3.1.0")
        description = self.spec["info"]["description"]
        self.assertIn("not the complete Phase 1 API", description)
        self.assertIn("/api/v1/service-requests", self.spec["paths"])
        self.assertIn("/api/v1/admin/notifications", self.spec["paths"])

    def test_operation_ids_are_unique(self):
        operation_ids = []
        for path_item in self.spec["paths"].values():
            for method, operation in path_item.items():
                if method.lower() in {"get", "post", "put", "patch", "delete", "options", "head", "trace"}:
                    operation_ids.append(operation["operationId"])
        self.assertEqual(len(operation_ids), len(set(operation_ids)))

    def test_all_local_refs_resolve(self):
        for ref in local_refs(self.spec):
            with self.subTest(ref=ref):
                self.assertIsNotNone(resolve_pointer(self.spec, ref))

    def test_request_schema_excludes_customer_uploads_and_freezes_callback_enum(self):
        schema = self.spec["components"]["schemas"]["ServiceRequestCreate"]
        self.assertFalse(schema["additionalProperties"])
        self.assertNotIn("attachments", schema["properties"])
        self.assertEqual(
            schema["properties"]["preferred_contact_time"]["enum"],
            ["morning", "midday", "afternoon", None],
        )
        self.assertEqual(
            schema["required"],
            ["full_name", "phone", "service_id", "city", "area"],
        )

    def test_notification_contract_has_no_secrets_or_arbitrary_message_composer(self):
        schemas = self.spec["components"]["schemas"]
        settings = schemas["NotificationSettings"]
        self.assertNotIn("api_key", settings["properties"])
        self.assertNotIn("password", settings["properties"])
        self.assertIn("/api/v1/admin/notifications/{id}/retry", self.spec["paths"])
        self.assertIn("/api/v1/admin/notifications/{id}/resend", self.spec["paths"])
        self.assertIn("/api/v1/admin/notifications/test", self.spec["paths"])
        self.assertNotIn("/api/v1/admin/notifications/bulk", self.spec["paths"])

    def test_admin_operations_require_session_security(self):
        for path, path_item in self.spec["paths"].items():
            if "/admin/" not in path:
                continue
            for method, operation in path_item.items():
                if method.lower() in {"get", "post", "put", "patch", "delete"}:
                    self.assertTrue(any("adminSessionCookie" in scheme for scheme in operation.get("security", [])))


if __name__ == "__main__":
    unittest.main()
