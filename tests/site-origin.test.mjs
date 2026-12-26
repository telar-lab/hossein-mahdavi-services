import test from "node:test";
import assert from "node:assert/strict";
import {
  getCanonicalUrl,
  getPublicSiteOrigin,
  getSocialImageUrl,
  isPublicIndexingEnabled,
} from "../src/lib/site-origin.ts";

function withEnvironment(values, callback) {
  const keys = ["NODE_ENV", "PUBLIC_INDEXING_ENABLED", "NEXT_PUBLIC_SITE_URL"];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));

  for (const key of keys) {
    if (Object.hasOwn(values, key)) {
      if (values[key] === undefined) delete process.env[key];
      else process.env[key] = values[key];
    }
  }

  try {
    callback();
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
}

test("public indexing requires production, explicit opt-in, and a valid HTTPS origin", () => {
  withEnvironment({
    NODE_ENV: "production",
    PUBLIC_INDEXING_ENABLED: "true",
    NEXT_PUBLIC_SITE_URL: "https://example.com",
  }, () => {
    assert.equal(getPublicSiteOrigin()?.origin, "https://example.com");
    assert.equal(isPublicIndexingEnabled(), true);
  });
});

test("public indexing remains disabled outside production or without explicit opt-in", () => {
  const validOrigin = "https://example.com";

  for (const values of [
    { NODE_ENV: "development", PUBLIC_INDEXING_ENABLED: "true", NEXT_PUBLIC_SITE_URL: validOrigin },
    { NODE_ENV: "test", PUBLIC_INDEXING_ENABLED: "true", NEXT_PUBLIC_SITE_URL: validOrigin },
    { NODE_ENV: "production", PUBLIC_INDEXING_ENABLED: "false", NEXT_PUBLIC_SITE_URL: validOrigin },
    { NODE_ENV: "production", PUBLIC_INDEXING_ENABLED: undefined, NEXT_PUBLIC_SITE_URL: validOrigin },
  ]) {
    withEnvironment(values, () => assert.equal(isPublicIndexingEnabled(), false));
  }
});

test("invalid or absent public origins fail closed", () => {
  const invalidOrigins = [
    undefined,
    "http://example.com",
    "https://user:password@example.com",
    "https://example.com/path",
    "https://example.com?query=1",
    "https://example.com#fragment",
    "https://localhost",
    "https://app.localhost",
    "https://127.0.0.1",
    "https://192.168.1.10",
    "https://[::1]",
    "https://internal",
    "https://app.internal",
    "https://app.local",
    "https://app.test",
    "https://example.invalid",
    "https://app.invalid",
    "https://app.example",
    "not-a-url",
  ];

  for (const origin of invalidOrigins) {
    withEnvironment({
      NODE_ENV: "production",
      PUBLIC_INDEXING_ENABLED: "true",
      NEXT_PUBLIC_SITE_URL: origin,
    }, () => {
      assert.equal(getPublicSiteOrigin(), null);
      assert.equal(isPublicIndexingEnabled(), false);
      assert.equal(getCanonicalUrl("/contact"), undefined);
    });
  }
});

test("canonical URLs are absolute, origin-bound, and reject protocol-relative paths", () => {
  withEnvironment({
    NODE_ENV: "production",
    PUBLIC_INDEXING_ENABLED: "true",
    NEXT_PUBLIC_SITE_URL: "https://example.com",
  }, () => {
    assert.equal(getCanonicalUrl("/contact"), "https://example.com/contact");
    assert.equal(getCanonicalUrl("//attacker.invalid/path"), undefined);
    assert.equal(getCanonicalUrl("contact"), undefined);
  });
});

test("social image URLs are absolute only when a verified public origin exists", () => {
  withEnvironment({
    NEXT_PUBLIC_SITE_URL: "https://example.com",
  }, () => {
    assert.equal(
      getSocialImageUrl("/brand/dama-gostar-emblem.jpeg"),
      "https://example.com/brand/dama-gostar-emblem.jpeg",
    );
    assert.equal(getSocialImageUrl("//attacker.invalid/image.jpeg"), undefined);
    assert.equal(getSocialImageUrl("relative-image.jpeg"), undefined);
  });

  for (const origin of [undefined, "http://example.com", "not-a-url"]) {
    withEnvironment({ NEXT_PUBLIC_SITE_URL: origin }, () => {
      assert.equal(getSocialImageUrl("/brand/dama-gostar-emblem.jpeg"), undefined);
    });
  }
});
