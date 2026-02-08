import request from "supertest";
import app from "../src/server.js";
import LeaveType from "../src/services/leaveType.service.js";

describe("LeaveType API", () => {
  let createdLeaveType;
  let token;

  beforeEach(async () => {
    // Truncation handled by setup.js
    createdLeaveType = await global.factory.create("LeaveType");
    const adminUser = await global.factory.create("User", { role: "ADMIN" });
    token = global.generateAuthToken(adminUser);
  });

  it("GET /api/v1/leave-types should return all leave types", async () => {
    const res = await request(app)
      .get("/api/v1/leave-types")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.find((l) => l.id === createdLeaveType.id)).toBeTruthy();
  });

  it("GET /api/v1/leave-types/:id should return a single leave type", async () => {
    const res = await request(app)
      .get(`/api/v1/leave-types/${createdLeaveType.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdLeaveType.id);
    expect(res.body).toHaveProperty("name", createdLeaveType.name);
  });

  it("GET /api/v1/leave-types/:id should return 404 for non-existent leave type", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .get(`/api/v1/leave-types/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "LeaveType not found");
  });

  it("GET /api/v1/leave-types/name/:name should return a single leave type by name", async () => {
    const res = await request(app)
      .get(`/api/v1/leave-types/name/${createdLeaveType.name}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("name", createdLeaveType.name);
  });

  it("GET /api/v1/leave-types/name/:name should return 404 for non-existent leave type name", async () => {
    const res = await request(app)
      .get("/api/v1/leave-types/name/non-existent-name")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty(
      "message",
      "LeaveType not found with this name",
    );
  });

  it("POST /api/v1/leave-types should create a new leave type", async () => {
    const newLeaveTypeData = await global.factory.attrs("LeaveType");
    const res = await request(app)
      .post("/api/v1/leave-types")
      .set("Authorization", `Bearer ${token}`)
      .send(newLeaveTypeData);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("name", newLeaveTypeData.name);

    const fetchedLeaveType = await LeaveType.findByPk(res.body.id);
    expect(fetchedLeaveType).not.toBeNull();
    expect(fetchedLeaveType.name).toBe(newLeaveTypeData.name);
  });

  it("PUT /api/v1/leave-types/:id should update an existing leave type", async () => {
    const updatedName = "Updated Leave Type Name";
    const res = await request(app)
      .put(`/api/v1/leave-types/${createdLeaveType.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ ...createdLeaveType.dataValues, name: updatedName });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdLeaveType.id);
    expect(res.body).toHaveProperty("name", updatedName);

    const fetchedLeaveType = await LeaveType.findByPk(createdLeaveType.id);
    expect(fetchedLeaveType.name).toBe(updatedName);
  });

  it("PUT /api/v1/leave-types/:id should return 404 for non-existent leave type", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .put(`/api/v1/leave-types/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated Name" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "LeaveType not found");
  });

  it("DELETE /api/v1/leave-types/:id should delete a leave type", async () => {
    const res = await request(app)
      .delete(`/api/v1/leave-types/${createdLeaveType.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdLeaveType.id);

    const fetchedLeaveType = await LeaveType.findByPk(createdLeaveType.id);
    expect(fetchedLeaveType).toBeNull();
  });

  it("DELETE /api/v1/leave-types/:id should return 404 for non-existent leave type", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .delete(`/api/v1/leave-types/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "LeaveType not found");
  });
});
