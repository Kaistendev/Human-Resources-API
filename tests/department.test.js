import request from "supertest";
import app from "../src/server.js";
import Department from "../src/services/department.service.js";

describe("Department API", () => {
  let createdDepartment;
  let token;

  beforeEach(async () => {
    createdDepartment = await global.factory.create("Department");
    const adminUser = await global.factory.create("User", { role: "ADMIN" });
    token = global.generateAuthToken(adminUser);
  });

  afterAll(async () => {
    // Tests are running in same process, no need to close connection here if setup.js handles it,
    // but ok to leave it if setup.js doesn't close it immediately.
    // However, since setup.js has afterAll closure, we might not need it here.
  });

  it("GET /api/v1/departments should return all departments", async () => {
    const res = await request(app)
      .get("/api/v1/departments")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.find((d) => d.id === createdDepartment.id)).toBeTruthy();
  });

  it("GET /api/v1/departments/:id should return a single department", async () => {
    const res = await request(app)
      .get(`/api/v1/departments/${createdDepartment.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdDepartment.id);
    expect(res.body).toHaveProperty("name", createdDepartment.name);
  });

  it("GET /api/v1/departments/:id should return 404 for non-existent department", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .get(`/api/v1/departments/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Department not found");
  });

  it("POST /api/v1/departments should create a new department", async () => {
    const newDepartmentData = await global.factory.attrs("Department");
    const res = await request(app)
      .post("/api/v1/departments")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: newDepartmentData.name,
        description: newDepartmentData.description,
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("name", newDepartmentData.name);

    const fetchedDepartment = await Department.findByPk(res.body.id);
    expect(fetchedDepartment).not.toBeNull();
    expect(fetchedDepartment.name).toBe(newDepartmentData.name);
  });

  it("PUT /api/v1/departments/:id should update an existing department", async () => {
    const updatedName = "Updated Department Name";
    const res = await request(app)
      .put(`/api/v1/departments/${createdDepartment.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: updatedName, description: createdDepartment.description });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdDepartment.id);
    expect(res.body).toHaveProperty("name", updatedName);

    const fetchedDepartment = await Department.findByPk(createdDepartment.id);
    expect(fetchedDepartment.name).toBe(updatedName);
  });

  it("PUT /api/v1/departments/:id should return 404 for non-existent department", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .put(`/api/v1/departments/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated Name" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Department not found");
  });

  it("DELETE /api/v1/departments/:id should delete a department", async () => {
    const res = await request(app)
      .delete(`/api/v1/departments/${createdDepartment.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdDepartment.id);

    const fetchedDepartment = await Department.findByPk(createdDepartment.id);
    expect(fetchedDepartment).toBeNull();
  });

  it("DELETE /api/v1/departments/:id should return 404 for non-existent department", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .delete(`/api/v1/departments/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Department not found");
  });
});
