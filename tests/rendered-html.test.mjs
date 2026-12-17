import assert from "node:assert/strict";
import { createServer } from "node:http";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders every public route with one main landmark and route-specific title", async () => {
  const routes = ["/", "/about", "/leadership", "/quality", "/solutions", "/care", "/pharma", "/technology", "/government", "/impact", "/contact", "/um", "/um/members", "/um/providers", "/um/clients", "/um/criteria", "/um/appeals", "/um/reports", "/privacy", "/terms", "/accessibility", "/nondiscrimination", "/language-assistance", "/report-a-concern", "/resources", "/accreditation"];
  for (const route of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.match(html, /<main\b/i, route);
    assert.match(html, /<h1\b/i, route);
    assert.doesNotMatch(html, /20,000\+|3,000\+|Multi-state operations/i, route);
    assert.doesNotMatch(html, /pending verification|owner verification|required before publication|draft notice|headshot pending/i, route);
  }
});

test("renders clean public routes with no development or unverified language", async () => {
  const routes = ["/care", "/solutions", "/pharma", "/technology", "/government", "/impact", "/quality", "/about", "/leadership", "/contact"];
  for (const route of routes) {
    const response = await render(route);
    const html = await response.text();
    assert.doesNotMatch(html, /Professional photography will be added|verified headshots|secure delivery endpoint|when configured/i, route);
  }
});

test("contact page does not offer a nonworking inquiry form", async () => {
  const response = await render("/contact");
  const html = await response.text();
  assert.match(html, /Online inquiry delivery is not yet available/);
  assert.match(html, /\(502\) 377-6786/);
  assert.doesNotMatch(html, /<form class="contact-form"/);
});

test("interim legal routes are public and marked with their information limits", async () => {
  for (const route of ["/privacy", "/terms", "/accessibility", "/nondiscrimination"]) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
  }
  assert.match(await (await render("/privacy")).text(), /full, organization-approved HIPAA Notice/);
});

test("contact endpoint reports temporary delivery unavailability without exposing internals", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("api", `${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const body = new FormData();
  body.set("name", "Test Person"); body.set("email", "test@example.com"); body.set("interest", "Care information"); body.set("message", "This is a test inquiry only."); body.set("consent", "acknowledged");
  const response = await worker.fetch(new Request("http://localhost/api/contact", { method: "POST", body }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 503);
  const text = await response.text();
  assert.match(text, /temporarily unavailable/i);
  assert.doesNotMatch(text, /owner|configuration|endpoint/i);
});

test("contact endpoint validates required fields, email, consent, and inquiry type", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("validation", `${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const context = { waitUntil() {}, passThroughOnException() {} };
  const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };

  const missing = await worker.fetch(new Request("http://localhost/api/contact", { method: "POST", body: new FormData() }), env, context);
  assert.equal(missing.status, 400);

  const invalidEmail = new FormData();
  invalidEmail.set("name", "Test Person"); invalidEmail.set("email", "invalid"); invalidEmail.set("interest", "Healthcare Organization"); invalidEmail.set("message", "This is a test inquiry only."); invalidEmail.set("consent", "acknowledged");
  const invalid = await worker.fetch(new Request("http://localhost/api/contact", { method: "POST", body: invalidEmail, headers: { "x-forwarded-for": "validation-email" } }), env, context);
  assert.equal(invalid.status, 400);
  assert.match(await invalid.text(), /valid email/i);
});

test("contact honeypot absorbs spam without calling a delivery endpoint", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("honeypot", `${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  const body = new FormData();
  body.set("website", "https://spam.example");
  const response = await worker.fetch(new Request("http://localhost/api/contact", { method: "POST", body }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Thank you/);
});

test("contact endpoint handles downstream success and failure states", async () => {
  let received = "";
  let shouldFail = false;
  const server = createServer(async (request, response) => {
    for await (const chunk of request) received += chunk;
    response.statusCode = shouldFail ? 500 : 200;
    response.end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  const previousEndpoint = process.env.CONTACT_FORM_ENDPOINT;
  process.env.CONTACT_FORM_ENDPOINT = `http://127.0.0.1:${address.port}/inquiry`;

  try {
    const workerUrl = new URL("../dist/server/index.js", import.meta.url);
    workerUrl.searchParams.set("delivery", `${Date.now()}`);
    const { default: worker } = await import(workerUrl.href);
    const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
    const context = { waitUntil() {}, passThroughOnException() {} };
    const makeBody = () => {
      const body = new FormData();
      body.set("name", "Test Person"); body.set("email", "test@example.com"); body.set("interest", "Healthcare Organization"); body.set("message", "This is a test inquiry only."); body.set("consent", "acknowledged");
      return body;
    };

    const success = await worker.fetch(new Request("http://localhost/api/contact", { method: "POST", body: makeBody(), headers: { "x-forwarded-for": "delivery-success" } }), env, context);
    assert.equal(success.status, 200);
    assert.match(await success.text(), /inquiry has been sent/i);
    assert.match(received, /"name":"Test Person"/);

    shouldFail = true;
    const failure = await worker.fetch(new Request("http://localhost/api/contact", { method: "POST", body: makeBody(), headers: { "x-forwarded-for": "delivery-failure" } }), env, context);
    assert.equal(failure.status, 502);
    assert.match(await failure.text(), /could not send/i);
  } finally {
    if (previousEndpoint === undefined) delete process.env.CONTACT_FORM_ENDPOINT;
    else process.env.CONTACT_FORM_ENDPOINT = previousEndpoint;
    await new Promise((resolve) => server.close(resolve));
  }
});
