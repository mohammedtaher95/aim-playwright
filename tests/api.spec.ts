import { test, expect } from "@playwright/test";

// Playwright has BUILT-IN API testing — no Rest Assured / Axios needed
// The 'request' fixture gives you an HTTP client

test.describe("REST API Tests", () => {
  test("GET users list returns 200", async ({ request }) => {
    const response = await request.get("https://reqres.in/api/users?page=1");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data).toHaveLength(6);
    expect(body.data[0]).toHaveProperty("email");
  });

  test("POST creates new user", async ({ request }) => {
    const response = await request.post("https://reqres.in/api/users", {
      data: { name: "Ahmed Ali", job: "SDET" },
    });
    expect(response.status()).toBe(201);
    const user = await response.json();
    expect(user.name).toBe("Ahmed Ali");
    expect(user.id).toBeTruthy();
  });

  test("PUT updates user", async ({ request }) => {
    const response = await request.put("https://reqres.in/api/users/2", {
      data: { name: "Updated Name", job: "QA Lead" },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.name).toBe("Updated Name");
  });

  test("DELETE user returns 204", async ({ request }) => {
    const response = await request.delete("https://reqres.in/api/users/2");
    expect(response.status()).toBe(204);
  });
});
