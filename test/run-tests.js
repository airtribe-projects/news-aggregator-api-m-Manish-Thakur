import assert from "node:assert/strict";

import request from "supertest";

process.env.NODE_ENV = "test";

const { default: app } = await import("../src/app.js");

const tests = [
  {
    name: "GET / returns the API status",
    run: async () => {
      const response = await request(app).get("/");

      assert.equal(response.statusCode, 200);
      assert.equal(response.body.success, true);
      assert.equal(response.body.message, "News Aggregator API");
    },
  },
  {
    name: "GET /health returns a healthy response",
    run: async () => {
      const response = await request(app).get("/health");

      assert.equal(response.statusCode, 200);
      assert.equal(response.body.success, true);
      assert.equal(response.body.message, "OK");
      assert.equal(typeof response.body.data.uptime, "number");
      assert.equal(typeof response.body.data.timestamp, "string");
    },
  },
  {
    name: "Unknown routes return a 404 error",
    run: async () => {
      const response = await request(app).get("/does-not-exist");

      assert.equal(response.statusCode, 404);
      assert.equal(response.body.success, false);
      assert.match(response.body.message, /not found/i);
    },
  },
];

let failed = false;

for (const testCase of tests) {
  try {
    await testCase.run();
    console.log(`PASS ${testCase.name}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL ${testCase.name}`);
    console.error(error);
  }
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log(`All ${tests.length} smoke tests passed`);
}
