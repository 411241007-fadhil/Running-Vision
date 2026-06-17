import test from "node:test";
import assert from "node:assert/strict";
import {
  articleSchema,
  ideaSchema,
  newsletterSchema,
} from "../src/validation.js";

test("validates a published idea", () => {
  const result = ideaSchema.safeParse({
    slug: "safe-running",
    title: "Safe Running for Beginners",
    summary: "A practical and complete running guide.",
    category: "Training",
    status: "published",
    image: "/assets/test.jpg",
    externalUrl: "https://example.com"
  });
  assert.equal(result.success, true);
});

test("rejects malformed article slug", () => {
  const result = articleSchema.safeParse({
    slug: "Not Valid",
    title: "A valid article title",
    excerpt: "A sufficiently long article excerpt.",
    category: "Health",
    image: "/assets/test.jpg"
  });
  assert.equal(result.success, false);
});

test("rejects malformed newsletter email", () => {
  assert.equal(newsletterSchema.safeParse({ email: "not-an-email" }).success, false);
});

test("normalizes a valid newsletter email", () => {
  const result = newsletterSchema.parse({ email: " Runner@Example.COM " });
  assert.equal(result.email, "runner@example.com");
});
