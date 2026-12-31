from pathlib import Path
import unittest

import yaml


ROOT = Path(__file__).resolve().parents[2]
SPEC_PATH = ROOT / "docs" / "06-api" / "openapi.yaml"
COVERAGE_PATH = ROOT / "docs" / "06-api" / "OPENAPI-CONTRACT-COVERAGE.md"
INVENTORY_PATH = ROOT / "docs" / "06-api" / "PHASE-1-ADMIN-API-OPERATION-INVENTORY.md"
API_CONTRACT_PATH = ROOT / "docs" / "06-api" / "API-CONTRACT.md"
FIELD_REGISTER_PATH = ROOT / "docs" / "06-api" / "PHASE-1-API-FIELD-CONTRACT-REGISTER.md"
SECURITY_PATH = ROOT / "docs" / "07-security" / "AUTHENTICATION-AND-SECURITY.md"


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

    def test_admin_request_lifecycle_operations_are_declared(self):
        expected = {
            ("/api/v1/admin/service-requests", "get", "listAdminServiceRequests"),
            ("/api/v1/admin/service-requests/{id}", "get", "getAdminServiceRequest"),
            ("/api/v1/admin/service-requests/{id}/status", "patch", "changeAdminServiceRequestStatus"),
            ("/api/v1/admin/service-requests/{id}/history", "get", "listAdminServiceRequestHistory"),
        }
        actual = set()
        for path, path_item in self.spec["paths"].items():
            for method, operation in path_item.items():
                if method.lower() in {"get", "post", "put", "patch", "delete"}:
                    actual.add((path, method.lower(), operation.get("operationId")))
        self.assertTrue(expected.issubset(actual))

        for path in (
            "/api/v1/admin/service-requests",
            "/api/v1/admin/service-requests/{id}",
            "/api/v1/admin/service-requests/{id}/history",
        ):
            operation = self.spec["paths"][path]["get"]
            self.assertTrue(any("adminSessionCookie" in scheme for scheme in operation.get("security", [])))
            self.assertEqual(
                operation["responses"]["200"]["headers"]["Cache-Control"]["schema"]["const"],
                "private, no-store",
            )

        status_operation = self.spec["paths"]["/api/v1/admin/service-requests/{id}/status"]["patch"]
        self.assertTrue(any("adminSessionCookie" in scheme for scheme in status_operation.get("security", [])))
        self.assertIn(
            {"$ref": "#/components/parameters/CsrfToken"},
            status_operation["parameters"],
        )
        self.assertIn("409", status_operation["responses"])

    def test_admin_request_dtos_keep_private_fields_out_of_list_and_history_bounded(self):
        schemas = self.spec["components"]["schemas"]
        list_item = schemas["AdminServiceRequestListItem"]["properties"]
        detail = schemas["AdminServiceRequestDetail"]["properties"]
        self.assertNotIn("address", list_item)
        self.assertNotIn("description", list_item)
        self.assertNotIn("attachments", list_item)
        self.assertNotIn("attachments", detail)
        self.assertNotIn("status_history", detail)
        self.assertEqual(schemas["AdminRequestId"]["type"], "string")
        self.assertEqual(schemas["AdminRequestId"]["pattern"], "^[1-9][0-9]{0,19}$")
        history = schemas["AdminServiceRequestHistoryEntry"]["properties"]
        self.assertEqual(history["actor_type"]["enum"], ["system", "admin"])
        self.assertIn("actor_label_snapshot", history)
        self.assertIn("note", history)

    def test_admin_request_query_parameters_are_explicit_and_allowlisted(self):
        parameters = self.spec["components"]["parameters"]
        expected_names = {
            "page", "per_page", "search", "status", "service_id",
            "created_from", "created_to", "sort_by", "sort_direction",
        }
        operation = self.spec["paths"]["/api/v1/admin/service-requests"]["get"]
        actual = set()
        for item in operation["parameters"]:
            ref = item.get("$ref")
            if ref:
                actual.add(parameters[ref.rsplit("/", 1)[-1]]["name"])
        self.assertEqual(actual, expected_names)
        self.assertEqual(parameters["RequestSortBy"]["schema"]["enum"], ["created_at", "full_name", "status"])
        self.assertEqual(parameters["RequestSortDirection"]["schema"]["enum"], ["asc", "desc"])
        self.assertIn("Inclusive UTC", parameters["RequestCreatedFrom"]["description"])
        self.assertIn("Exclusive UTC", parameters["RequestCreatedTo"]["description"])

    def test_admin_request_lifecycle_traceability_is_synchronized(self):
        coverage = COVERAGE_PATH.read_text(encoding="utf-8")
        inventory = INVENTORY_PATH.read_text(encoding="utf-8")
        api_contract = API_CONTRACT_PATH.read_text(encoding="utf-8")
        field_register = FIELD_REGISTER_PATH.read_text(encoding="utf-8")
        for operation_id in (
            "listAdminServiceRequests",
            "getAdminServiceRequest",
            "changeAdminServiceRequestStatus",
            "listAdminServiceRequestHistory",
        ):
            with self.subTest(operation_id=operation_id):
                self.assertIn(operation_id, inventory)
        self.assertIn("GET /admin/service-requests", coverage)
        self.assertIn("PATCH /admin/service-requests/{id}/status", coverage)
        self.assertIn("GET /admin/service-requests/{id}/history", coverage)
        self.assertIn("created_from", api_contract)
        self.assertIn("created_to", field_register)
        self.assertIn("decimal string", field_register)

    def test_admin_request_history_is_read_only(self):
        path_item = self.spec["paths"]["/api/v1/admin/service-requests/{id}/history"]
        self.assertEqual(set(path_item), {"get"})

    def test_admin_request_status_schema_uses_canonical_values_and_atomic_history(self):
        self.assertEqual(
            self.spec["components"]["schemas"]["RequestStatus"]["enum"],
            ["new", "reviewing", "contact_needed", "in_progress", "completed", "cancelled"],
        )
        description = " ".join(
            self.spec["paths"]["/api/v1/admin/service-requests/{id}/status"]["patch"]["description"].split()
        )
        self.assertIn("same transaction", description)
        self.assertIn("new to reviewing or cancelled", description)
        self.assertIn("reviewing to contact_needed, in_progress or cancelled", description)
        self.assertIn("contact_needed to reviewing, in_progress or cancelled", description)
        self.assertIn("in_progress to contact_needed, completed or cancelled", description)
        self.assertIn("completed and cancelled are terminal", description)

    def test_admin_session_lifecycle_operations_are_declared(self):
        paths = self.spec["paths"]
        self.assertIn("/api/v1/auth/csrf-cookie", paths)
        self.assertIn("/api/v1/auth/admin/login", paths)
        self.assertIn("/api/v1/auth/me", paths)
        self.assertIn("/api/v1/auth/logout", paths)
        self.assertIn("204", paths["/api/v1/auth/csrf-cookie"]["get"]["responses"])
        self.assertIn("204", paths["/api/v1/auth/logout"]["post"]["responses"])

        login = paths["/api/v1/auth/admin/login"]["post"]
        self.assertEqual(login.get("security"), [])
        self.assertIn({"$ref": "#/components/parameters/CsrfToken"}, login["parameters"])
        self.assertIn("401", login["responses"])
        self.assertIn("429", login["responses"])

        current = paths["/api/v1/auth/me"]["get"]
        self.assertTrue(any("adminSessionCookie" in scheme for scheme in current.get("security", [])))
        logout = paths["/api/v1/auth/logout"]["post"]
        self.assertTrue(any("adminSessionCookie" in scheme for scheme in logout.get("security", [])))
        self.assertIn({"$ref": "#/components/parameters/CsrfToken"}, logout["parameters"])

    def test_admin_dashboard_contract_is_bounded_private_and_minimized(self):
        path = self.spec["paths"]["/api/v1/admin/dashboard"]["get"]
        self.assertEqual(path.get("parameters", []), [])
        self.assertTrue(any("adminSessionCookie" in scheme for scheme in path.get("security", [])))
        self.assertEqual(
            path["responses"]["200"]["headers"]["Cache-Control"]["schema"]["const"],
            "private, no-store",
        )
        dashboard = self.spec["components"]["schemas"]["AdminDashboard"]
        self.assertEqual(
            set(self.spec["components"]["schemas"]["AdminDashboardSummary"]["properties"]),
            {"total_requests", "new_requests", "reviewing_requests", "in_progress_requests", "completed_requests"},
        )
        self.assertEqual(dashboard["properties"]["recent_requests"]["maxItems"], 10)
        self.assertEqual(
            dashboard["properties"]["recent_requests"]["items"]["$ref"],
            "#/components/schemas/AdminServiceRequestListItem",
        )
        self.assertEqual(dashboard["properties"]["generated_at"]["format"], "date-time")
        description = " ".join(path["description"].split())
        self.assertIn("cancelled and contact_needed remain", description)
        self.assertIn("Zero counts and an empty array", description)

    def test_admin_dashboard_traceability_is_synchronized(self):
        inventory = INVENTORY_PATH.read_text(encoding="utf-8")
        coverage = COVERAGE_PATH.read_text(encoding="utf-8")
        api_contract = API_CONTRACT_PATH.read_text(encoding="utf-8")
        field_register = FIELD_REGISTER_PATH.read_text(encoding="utf-8")
        dashboard_ux = (ROOT / "docs" / "02-ux" / "WIREFRAME-ADMIN-DASHBOARD.md").read_text(encoding="utf-8")
        self.assertIn("getAdminDashboard", inventory)
        self.assertIn("GET /admin/dashboard", coverage)
        self.assertIn("total_requests", api_contract)
        self.assertIn("generated_at", field_register)
        self.assertIn("Fixed server-side maximum of 10", dashboard_ux)

    def test_admin_session_operation_traceability_is_synchronized(self):
        inventory = INVENTORY_PATH.read_text(encoding="utf-8")
        coverage = COVERAGE_PATH.read_text(encoding="utf-8")
        api_contract = API_CONTRACT_PATH.read_text(encoding="utf-8")
        security = SECURITY_PATH.read_text(encoding="utf-8")
        for operation_id in (
            "bootstrapAdminCsrfCookie",
            "loginAdmin",
            "getAdminSession",
            "logoutAdmin",
        ):
            with self.subTest(operation_id=operation_id):
                self.assertIn(operation_id, inventory)
        self.assertIn("GET /auth/csrf-cookie", coverage)
        self.assertIn("POST /auth/admin/login", coverage)
        self.assertIn("identifier", api_contract)
        self.assertIn("generic 401", security)
        self.assertNotIn("/api/v1/auth/register", self.spec["paths"])

    def test_admin_login_and_session_contract_avoid_bearer_tokens_and_account_enumeration(self):
        schemas = self.spec["components"]["schemas"]
        login = schemas["AdminLoginRequest"]
        self.assertEqual(login["required"], ["identifier", "password"])
        self.assertTrue(login["properties"]["password"]["writeOnly"])
        self.assertNotIn("access_token", login["properties"])
        self.assertNotIn("token", schemas["AdminSessionIdentity"]["properties"])
        self.assertIn("Generic invalid-credentials", self.spec["paths"]["/api/v1/auth/admin/login"]["post"]["responses"]["401"]["description"])
        self.assertIn("No", self.spec["paths"]["/api/v1/auth/admin/login"]["post"]["description"])

    def test_admin_session_identity_is_minimal_and_private(self):
        identity = self.spec["components"]["schemas"]["AdminSessionIdentity"]
        self.assertEqual(set(identity["properties"]), {"id", "name", "email", "role"})
        self.assertEqual(identity["properties"]["role"]["const"], "admin")
        self.assertEqual(
            self.spec["paths"]["/api/v1/auth/me"]["get"]["responses"]["200"]["headers"]["Cache-Control"]["schema"]["const"],
            "private, no-store",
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
            if "/admin/" not in path or path == "/api/v1/auth/admin/login":
                continue
            for method, operation in path_item.items():
                if method.lower() in {"get", "post", "put", "patch", "delete"}:
                    self.assertTrue(any("adminSessionCookie" in scheme for scheme in operation.get("security", [])))


    def test_phase_one_public_content_and_settings_operations_are_complete(self):
        paths = self.spec["paths"]
        expected = {
            "/api/v1/services": {"get"},
            "/api/v1/services/{slug}": {"get"},
            "/api/v1/service-categories": {"get"},
            "/api/v1/portfolio": {"get"},
            "/api/v1/portfolio/{slug}": {"get"},
            "/api/v1/articles": {"get"},
            "/api/v1/articles/{slug}": {"get"},
            "/api/v1/article-categories": {"get"},
            "/api/v1/settings/public": {"get"},
            "/api/v1/admin/services": {"get", "post"},
            "/api/v1/admin/services/{id}": {"get", "patch"},
            "/api/v1/admin/services/{id}/publish": {"post"},
            "/api/v1/admin/services/{id}/unpublish": {"post"},
            "/api/v1/admin/services/{id}/archive": {"post"},
            "/api/v1/admin/services/{id}/activation": {"patch"},
            "/api/v1/admin/service-categories": {"get"},
            "/api/v1/admin/portfolio": {"get", "post"},
            "/api/v1/admin/portfolio/{id}": {"get", "patch"},
            "/api/v1/admin/portfolio/{id}/publish": {"post"},
            "/api/v1/admin/portfolio/{id}/unpublish": {"post"},
            "/api/v1/admin/portfolio/{id}/archive": {"post"},
            "/api/v1/admin/portfolio/{id}/images": {"post"},
            "/api/v1/admin/portfolio/{id}/images/{imageId}": {"patch", "delete"},
            "/api/v1/admin/articles": {"get", "post"},
            "/api/v1/admin/articles/{id}": {"get", "patch"},
            "/api/v1/admin/articles/{id}/publish": {"post"},
            "/api/v1/admin/articles/{id}/unpublish": {"post"},
            "/api/v1/admin/articles/{id}/archive": {"post"},
            "/api/v1/admin/article-categories": {"get"},
            "/api/v1/admin/settings": {"get", "patch"},
            "/api/v1/admin/media": {"post"},
        }
        for path, methods in expected.items():
            with self.subTest(path=path):
                self.assertIn(path, paths)
                self.assertTrue(methods.issubset({m.lower() for m in paths[path]}))
        operations = [
            operation
            for path_item in paths.values()
            for method, operation in path_item.items()
            if method.lower() in {"get", "post", "put", "patch", "delete"}
        ]
        operation_ids = [operation["operationId"] for operation in operations]
        self.assertEqual(len(paths), 56)
        for path in (
            "/api/v1/admin/articles/{id}/publication-reviews",
            "/api/v1/admin/articles/{id}/technical-review",
            "/api/v1/admin/articles/{id}/technical-review/{reviewId}/withdraw",
            "/api/v1/admin/articles/{id}/editorial-approval",
        ):
            self.assertIn(path, paths)
        self.assertEqual(len(operation_ids), 62)
        self.assertEqual(len(operation_ids), len(set(operation_ids)))

    def test_content_lists_use_resource_specific_sort_allowlists_and_lookup_categories_are_unpaged(self):
        paths = self.spec["paths"]
        expected = {
            "/api/v1/services": "ServiceSortBy",
            "/api/v1/admin/services": "ServiceSortBy",
            "/api/v1/portfolio": "PortfolioSortBy",
            "/api/v1/admin/portfolio": "PortfolioSortBy",
            "/api/v1/articles": "ArticleSortBy",
            "/api/v1/admin/articles": "ArticleSortBy",
        }
        for path, parameter in expected.items():
            with self.subTest(path=path):
                refs = [p.get("$ref", "") for p in paths[path]["get"].get("parameters", [])]
                self.assertIn(f"#/components/parameters/{parameter}", refs)
                self.assertNotIn("#/components/parameters/ContentSortBy", refs)
        for path in (
            "/api/v1/service-categories",
            "/api/v1/admin/service-categories",
            "/api/v1/article-categories",
            "/api/v1/admin/article-categories",
        ):
            with self.subTest(path=path):
                self.assertEqual(paths[path]["get"].get("parameters", []), [])

    def test_admin_content_mutations_require_session_and_csrf(self):
        for path, path_item in self.spec["paths"].items():
            if not path.startswith("/api/v1/admin/"):
                continue
            for method, operation in path_item.items():
                if method.lower() not in {"post", "put", "patch", "delete"}:
                    continue
                with self.subTest(path=path, method=method):
                    self.assertTrue(any("adminSessionCookie" in scheme for scheme in operation.get("security", [])))
                    refs = [p.get("$ref") for p in operation.get("parameters", [])]
                    self.assertIn("#/components/parameters/CsrfToken", refs)

    def test_public_content_dtos_expose_no_internal_database_or_admin_fields(self):
        schemas = self.spec["components"]["schemas"]
        for name in ("PublicCategory", "PublicMedia", "PublicService", "PublicPortfolio", "PublicArticle", "PublicSettings"):
            with self.subTest(schema=name):
                props = schemas[name]["properties"]
                self.assertNotIn("id", props)
                self.assertNotIn("featured_media_id", props)
                self.assertNotIn("uploader_id", props)
                self.assertNotIn("storage_path", props)
                self.assertNotIn("address_is_public", props)
        self.assertNotIn("api_key", schemas["AdminSettings"]["properties"])
        self.assertNotIn("password", schemas["AdminSettings"]["properties"])

    def test_service_activation_returns_the_updated_service_representation(self):
        operation = self.spec["paths"]["/api/v1/admin/services/{id}/activation"]["patch"]
        self.assertEqual(
            operation["responses"]["200"]["content"]["application/json"]["schema"]["$ref"],
            "#/components/schemas/AdminServiceEnvelope",
        )
        self.assertIn("#/components/parameters/ContentId", [p.get("$ref") for p in operation["parameters"]])

    def test_settings_and_media_visibility_contracts_are_typed(self):
        schemas = self.spec["components"]["schemas"]
        public_settings = schemas["PublicSettings"]["properties"]
        admin_settings = schemas["AdminSettings"]["properties"]
        self.assertEqual(public_settings["opening_hours_timezone"]["const"], "Asia/Tehran")
        self.assertEqual(admin_settings["opening_hours_timezone"]["const"], "Asia/Tehran")
        self.assertEqual(
            public_settings["opening_hours"]["items"]["$ref"],
            "#/components/schemas/PublicOpeningHour",
        )
        self.assertEqual(
            public_settings["social_links"]["items"]["$ref"],
            "#/components/schemas/PublicSocialLink",
        )
        self.assertEqual(schemas["AdminMedia"]["properties"]["visibility"]["enum"], ["private", "public"])
        self.assertEqual(schemas["StagedAdminMedia"]["properties"]["visibility"]["const"], "private")
        self.assertEqual(
            schemas["MediaUploadEnvelope"]["allOf"][1]["properties"]["data"]["$ref"],
            "#/components/schemas/StagedAdminMedia",
        )

    def test_content_media_and_gallery_contract_preserve_private_staging_and_relation_boundary(self):
        paths = self.spec["paths"]
        upload = paths["/api/v1/admin/media"]["post"]
        self.assertTrue(any("adminSessionCookie" in scheme for scheme in upload.get("security", [])))
        self.assertIn("#/components/parameters/CsrfToken", [p.get("$ref") for p in upload["parameters"]])
        upload_schema = upload["requestBody"]["content"]["multipart/form-data"]["schema"]
        self.assertEqual(upload_schema["required"], ["file"])
        self.assertNotIn("request_id", upload_schema["properties"])
        self.assertNotIn("/api/v1/admin/service-requests/{id}/attachments/{attachmentId}", paths)
        detach = paths["/api/v1/admin/portfolio/{id}/images/{imageId}"]["delete"]
        self.assertIn("not purged", detach["responses"]["204"]["description"])
        self.assertNotIn("/api/v1/public/requests/{request_reference}", paths)

    def test_content_contract_traceability_and_phase_exclusions_are_synchronized(self):
        inventory = INVENTORY_PATH.read_text(encoding="utf-8")
        coverage = COVERAGE_PATH.read_text(encoding="utf-8")
        api_contract = API_CONTRACT_PATH.read_text(encoding="utf-8")
        field_register = FIELD_REGISTER_PATH.read_text(encoding="utf-8")
        for operation_id in (
            "listPublicServices", "getPublicService", "listPublicPortfolio",
            "getPublicPortfolioProject", "listPublicArticles", "getPublicArticle",
            "getPublicSettings", "listAdminServices", "createAdminService",
            "updateAdminService", "publishAdminService", "listAdminPortfolio",
            "attachAdminPortfolioImage", "detachAdminPortfolioImage",
            "listAdminArticles", "updateAdminArticle", "getAdminSettings",
            "updateAdminSettings", "uploadAdminContentMedia",
        ):
            with self.subTest(operation_id=operation_id):
                self.assertIn(operation_id, self.spec["paths"].__str__())
        self.assertIn("Customer request-image uploads are excluded from Phase 1", field_register)
        self.assertIn("manual redirect CRUD are excluded", " ".join(self.spec["info"]["description"].split()))
        self.assertIn("one optional category per article", field_register)
        self.assertIn("Redirect resolution is a Next.js server-layer behavior", self.spec["info"]["description"])
        self.assertIn("OPENAPI", coverage.upper())

if __name__ == "__main__":
    unittest.main()
