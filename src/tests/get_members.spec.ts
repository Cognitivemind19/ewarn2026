import { test, expect, request, APIRequestContext } from "@playwright/test";

let api: APIRequestContext; // Strongly typed API context

// -------------------- FIXTURE: Create API Client --------------------

test.beforeAll(async () => {
  const username = "admin";
  const password = "admin";

  const basicAuthString = Buffer.from(`${username}:${password}`).toString(
    "base64"
  );

  api = await request.newContext({
    baseURL: "http://localhost:5002/", // <-- UPDATE IF NEEDED
    extraHTTPHeaders: {
      "Content-Type": "application/json",
      Accept: "*/*",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:118.0) Gecko/20100101 Firefox/118.0",
      "Accept-Encoding": "gzip, deflate, br",
      Connection: "keep-alive",
      Authorization: `Basic ${basicAuthString}`, // <-- Correct for Basic Auth
    },
  });
});

// -------------------- POST API TEST --------------------

test("POST API example", async () => {
  interface MemberPayload {
    name: string;
    gender: string;
  }

  const response = await api.get("api/members");

  // 1. Status Code
  expect(response.status()).toBe(200);

  // 2. JSON Response
  const json = await response.json();
  console.log("POST Response:", json);

  // 3. Assertions
  expect(json.data?.id).not.toBeNull();
});

// -------------------- GET API TEST (Optional) --------------------

// test("GET API example", async () => {
//   const response = await api.get("/your-get-endpoint?param=value");

//   expect(response.status()).toBe(200);

//   const json = await response.json();
//   console.log("GET Response:", json);

//   expect(json).toHaveProperty("items");
//   expect(json.items.length).toBeGreaterThan(0);
// });

