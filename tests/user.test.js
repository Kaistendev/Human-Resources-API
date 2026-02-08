import request from "supertest";
import app from "../src/server.js";
import User, { comparePassword } from "../src/services/user.service.js";
import { faker } from "@faker-js/faker";

describe("User API", () => {
  let adminUser;
  let employeeUser;
  let employee;
  let token;

  beforeEach(async () => {
    // Truncation handled by setup.js

    // Create an employee for association
    const department = await global.factory.create("Department");
    employee = await global.factory.create("Employee", {
      departament_id: department.id,
    });

    // Create an admin user
    adminUser = await global.factory.create("User", {
      username: "admin_test",
      email: "admin_test@example.com",
      password: "password123",
      role: "ADMIN",
    });
    token = global.generateAuthToken(adminUser);

    // Create an employee user associated with an employee
    employeeUser = await global.factory.create("User", {
      username: "employee_test",
      email: "employee_test@example.com",
      password: "password123",
      role: "EMPLOYEE",
      employee_id: employee.id,
    });
  });

  // --- User CRUD Tests ---

  it("GET /api/v1/users should return all users", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(2); // adminUser and employeeUser
    // use find to check existence
    expect(res.body.find((u) => u.id === adminUser.id)).toBeTruthy();
    expect(res.body[0]).not.toHaveProperty("password"); // Ensure password is not returned
  });

  it("GET /api/v1/users/:id should return a single user", async () => {
    const res = await request(app)
      .get(`/api/v1/users/${adminUser.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", adminUser.id);
    expect(res.body).toHaveProperty("username", adminUser.username);
    expect(res.body).not.toHaveProperty("password"); // Ensure password is not returned
  });

  it("GET /api/v1/users/:id should return 404 for non-existent user", async () => {
    const res = await request(app)
      .get("/api/v1/users/00000000-0000-0000-0000-000000000000")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "User not found");
  });

  it("POST /api/v1/users should create a new user", async () => {
    const newUserData = {
      username: faker.internet.userName() + "_new",
      password: "newpassword123",
      email: "new_" + faker.internet.email(),
      role: "MANAGER", // Matches enum
      employee_id: null,
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${token}`)
      .send(newUserData);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("username", newUserData.username);
    expect(res.body).not.toHaveProperty("password"); // Ensure password is not returned

    const createdUser = await User.findByPk(res.body.id);
    expect(createdUser).not.toBeNull();
    // Check if password was hashed
    expect(
      await comparePassword(newUserData.password, createdUser.password),
    ).toBe(true);
  });

  it("POST /api/v1/users should return 400 for validation errors", async () => {
    const invalidUserData = {
      username: "sh", // too short
      password: "123", // too short
      email: "invalid-email",
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${token}`)
      .send(invalidUserData);
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty("message", "Validation error");
    expect(res.body).toHaveProperty("errors");
    // Check if errors array is populated
    const errors = res.body.errors;
    expect(Array.isArray(errors)).toBe(true);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("POST /api/v1/users should return 409 for duplicate username", async () => {
    const duplicateUserData = {
      username: adminUser.username, // Use existing username
      password: "somepassword",
      email: faker.internet.email(),
      role: "EMPLOYEE",
    };
    const res = await request(app)
      .post("/api/v1/users")
      .set("Authorization", `Bearer ${token}`)
      .send(duplicateUserData);
    expect(res.statusCode).toEqual(409);
    expect(res.body).toHaveProperty(
      "message",
      "User with this username or email already exists",
    );
  });

  it("PUT /api/v1/users/:id should update an existing user", async () => {
    const updatedUsername = "updated_admin";
    const res = await request(app)
      .put(`/api/v1/users/${adminUser.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ username: updatedUsername, email: "updated_admin@example.com" });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", adminUser.id);
    expect(res.body).toHaveProperty("username", updatedUsername);
    expect(res.body).not.toHaveProperty("password");

    const fetchedUser = await User.findByPk(adminUser.id);
    expect(fetchedUser.username).toBe(updatedUsername);
  });

  it("PUT /api/v1/users/:id should return 404 for non-existent user", async () => {
    const res = await request(app)
      .put("/api/v1/users/00000000-0000-0000-0000-000000000000")
      .set("Authorization", `Bearer ${token}`)
      .send({ username: "non_existent_user" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "User not found");
  });

  it("PUT /api/v1/users/:id should hash new password if provided", async () => {
    const newPassword = "new_strong_password";
    const res = await request(app)
      .put(`/api/v1/users/${adminUser.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ password: newPassword });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", adminUser.id);

    const fetchedUser = await User.findByPk(adminUser.id);
    expect(await comparePassword(newPassword, fetchedUser.password)).toBe(true);
    expect(await comparePassword("password123", fetchedUser.password)).toBe(
      false,
    );
  });

  it("DELETE /api/v1/users/:id should delete a user", async () => {
    const res = await request(app)
      .delete(`/api/v1/users/${adminUser.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("message", "User deleted successfully");

    const fetchedUser = await User.findByPk(adminUser.id);
    expect(fetchedUser).toBeNull();
  });

  it("DELETE /api/v1/users/:id should return 404 for non-existent user", async () => {
    const res = await request(app)
      .delete("/api/v1/users/00000000-0000-0000-0000-000000000000")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "User not found");
  });

  // --- Login Tests (No token needed) ---

  it("POST /api/v1/auth/login should allow valid user to log in", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ username: adminUser.username, password: "password123" });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("message", "Login successful");
    expect(res.body.user).toHaveProperty("username", adminUser.username);
    expect(res.body.user).not.toHaveProperty("password"); // Ensure password is not returned
  });

  it("POST /api/v1/auth/login should return 401 for invalid password", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ username: adminUser.username, password: "wrongpassword" });
    expect(res.statusCode).toEqual(401);
    expect(res.body).toHaveProperty("message", "Invalid credentials");
  });

  it("POST /api/v1/auth/login should return 401 for non-existent username", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ username: "non_existent_user", password: "anypassword" });
    expect(res.statusCode).toEqual(401);
    expect(res.body).toHaveProperty("message", "Invalid credentials");
  });

  it("POST /api/v1/auth/login should return 400 for validation errors", async () => {
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ username: "", password: "123" }); // Invalid data
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty("message", "Validation error");
    expect(res.body).toHaveProperty("errors");
    expect(res.body.errors.length).toBeGreaterThan(0);
  });
});
