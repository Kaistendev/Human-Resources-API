import request from "supertest";
import app from "../src/server.js";
import Attendance from "../src/services/attendance.service.js";

describe("Attendance API", () => {
  let createdEmployee;
  let createdAttendance;
  let token;

  beforeEach(async () => {
    // Truncation handled by setup.js
    const department = await global.factory.create("Department");
    createdEmployee = await global.factory.create("Employee", {
      departament_id: department.id,
    });
    createdAttendance = await global.factory.create("Attendance", {
      employee_id: createdEmployee.id,
    });
    const adminUser = await global.factory.create("User", { role: "ADMIN" });
    token = global.generateAuthToken(adminUser);
  });

  it("GET /api/v1/attendances should return all attendance records", async () => {
    const res = await request(app)
      .get("/api/v1/attendances")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.find((a) => a.id === createdAttendance.id)).toBeTruthy();
  });

  it("GET /api/v1/attendances/:id should return a single attendance record", async () => {
    const res = await request(app)
      .get(`/api/v1/attendances/${createdAttendance.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdAttendance.id);
    expect(res.body).toHaveProperty(
      "employee_id",
      createdAttendance.employee_id,
    );
  });

  it("GET /api/v1/attendances/:id should return 404 for non-existent record", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .get(`/api/v1/attendances/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Attendance record not found");
  });

  it("GET /api/v1/attendances/employee/:employee_id should return attendance records for a specific employee", async () => {
    const res = await request(app)
      .get(`/api/v1/attendances/employee/${createdEmployee.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty("employee_id", createdEmployee.id);
  });

  it("GET /api/v1/attendances/employee/:employee_id should return 404 for non-existent employee attendance", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .get(`/api/v1/attendances/employee/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty(
      "message",
      "No attendance records found for this employee",
    );
  });

  it("POST /api/v1/attendances should create a new attendance record", async () => {
    const newAttendanceData = await global.factory.attrs("Attendance", {
      employee_id: createdEmployee.id,
    });
    const res = await request(app)
      .post("/api/v1/attendances")
      .set("Authorization", `Bearer ${token}`)
      .send(newAttendanceData);
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty(
      "employee_id",
      newAttendanceData.employee_id,
    );

    const fetchedAttendance = await Attendance.findByPk(res.body.id);
    expect(fetchedAttendance).not.toBeNull();
    expect(fetchedAttendance.checkIn).toBe(newAttendanceData.checkIn);
  });

  it("PUT /api/v1/attendances/:id should update an existing attendance record", async () => {
    const updatedStatus = "LATE";
    const res = await request(app)
      .put(`/api/v1/attendances/${createdAttendance.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ ...createdAttendance.dataValues, status: updatedStatus });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdAttendance.id);
    expect(res.body).toHaveProperty("status", updatedStatus);

    const fetchedAttendance = await Attendance.findByPk(createdAttendance.id);
    expect(fetchedAttendance.status).toBe(updatedStatus);
  });

  it("PUT /api/v1/attendances/:id should return 404 for non-existent record", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .put(`/api/v1/attendances/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "ABSENT" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Attendance record not found");
  });

  it("DELETE /api/v1/attendances/:id should delete an attendance record", async () => {
    const res = await request(app)
      .delete(`/api/v1/attendances/${createdAttendance.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdAttendance.id);

    const fetchedAttendance = await Attendance.findByPk(createdAttendance.id);
    expect(fetchedAttendance).toBeNull();
  });

  it("DELETE /api/v1/attendances/:id should return 404 for non-existent record", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000";
    const res = await request(app)
      .delete(`/api/v1/attendances/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Attendance record not found");
  });
});
