import request from "supertest";
import app from "../src/server.js";
import LeaveRequest from "../src/services/LeaveRequest.service.js";

describe("LeaveRequest API", () => {
  let createdEmployee;
  let createdLeaveType;
  let createdLeaveRequest;
  let token;

  beforeEach(async () => {
    // Truncation handled by setup.js
    const department = await global.factory.create("Department");
    createdEmployee = await global.factory.create("Employee", {
      departament_id: department.id,
    });
    createdLeaveType = await global.factory.create("LeaveType");
    createdLeaveRequest = await global.factory.create("LeaveRequest", {
      employee_id: createdEmployee.id,
      leave_type_id: createdLeaveType.id,
    });
    const adminUser = await global.factory.create("User", { role: "ADMIN" });
    token = global.generateAuthToken(adminUser);
  });

  it("GET /api/v1/leave-requests should return all leave requests", async () => {
    const res = await request(app)
      .get("/api/v1/leave-requests")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.find((l) => l.id === createdLeaveRequest.id)).toBeTruthy();
  });

  it("GET /api/v1/leave-requests/:id should return a single leave request", async () => {
    const res = await request(app)
      .get(`/api/v1/leave-requests/${createdLeaveRequest.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdLeaveRequest.id);
    expect(res.body).toHaveProperty(
      "employee_id",
      createdLeaveRequest.employee_id,
    );
  });

  it("GET /api/v1/leave-requests/:id should return 404 for non-existent leave request", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .get(`/api/v1/leave-requests/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "LeaveRequest not found");
  });

  it("GET /api/v1/leave-requests/employee/:employee_id should return leave requests for a specific employee", async () => {
    const res = await request(app)
      .get(`/api/v1/leave-requests/employee/${createdEmployee.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("employee_id", createdEmployee.id);
  });

  it("GET /api/v1/leave-requests/employee/:employee_id should return 404 for non-existent employee leave requests", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .get(`/api/v1/leave-requests/employee/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty(
      "message",
      "No leave requests found for this employee",
    );
  });

  it("POST /api/v1/leave-requests should create a new leave request", async () => {
    const newLeaveRequestData = await global.factory.attrs("LeaveRequest", {
      employee_id: createdEmployee.id,
      leave_type_id: createdLeaveType.id,
    });
    const res = await request(app)
      .post("/api/v1/leave-requests")
      .set("Authorization", `Bearer ${token}`)
      .send(newLeaveRequestData);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty(
      "employee_id",
      newLeaveRequestData.employee_id,
    );

    const fetchedLeaveRequest = await LeaveRequest.findByPk(res.body.id);
    expect(fetchedLeaveRequest).not.toBeNull();
    expect(fetchedLeaveRequest.reason).toBe(newLeaveRequestData.reason);
  });

  it("PUT /api/v1/leave-requests/:id should update an existing leave request", async () => {
    const updatedStatus = "APPROVED";
    const res = await request(app)
      .put(`/api/v1/leave-requests/${createdLeaveRequest.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ ...createdLeaveRequest.dataValues, status: updatedStatus });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdLeaveRequest.id);
    expect(res.body).toHaveProperty("status", updatedStatus);

    const fetchedLeaveRequest = await LeaveRequest.findByPk(
      createdLeaveRequest.id,
    );
    expect(fetchedLeaveRequest.status).toBe(updatedStatus);
  });

  it("PUT /api/v1/leave-requests/:id should return 404 for non-existent leave request", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .put(`/api/v1/leave-requests/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "REJECTED" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "LeaveRequest not found");
  });

  it("DELETE /api/v1/leave-requests/:id should delete a leave request", async () => {
    const res = await request(app)
      .delete(`/api/v1/leave-requests/${createdLeaveRequest.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdLeaveRequest.id);

    const fetchedLeaveRequest = await LeaveRequest.findByPk(
      createdLeaveRequest.id,
    );
    expect(fetchedLeaveRequest).toBeNull();
  });

  it("DELETE /api/v1/leave-requests/:id should return 404 for non-existent leave request", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .delete(`/api/v1/leave-requests/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "LeaveRequest not found");
  });
});
