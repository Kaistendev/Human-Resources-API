import request from "supertest";
import app from "../src/server.js";
import Employee from "../src/services/employee.service.js";

describe("Employee API", () => {
  let createdEmployee;
  let createdDepartment;
  let token;

  beforeEach(async () => {
    createdDepartment = await global.factory.create("Department");
    createdEmployee = await global.factory.create("Employee", {
      departament_id: createdDepartment.id,
    });
    const adminUser = await global.factory.create("User", { role: "ADMIN" });
    token = global.generateAuthToken(adminUser);
  });

  afterAll(async () => {
    // Connection closing handled by setup.js
  });

  it("GET /api/v1/employees should return all employees", async () => {
    const res = await request(app)
      .get("/api/v1/employees")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.find((e) => e.id === createdEmployee.id)).toBeTruthy();
  });

  it("GET /api/v1/employees/:id should return a single employee", async () => {
    const res = await request(app)
      .get(`/api/v1/employees/${createdEmployee.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdEmployee.id);
    expect(res.body).toHaveProperty("name", createdEmployee.name);
  });

  it("GET /api/v1/employees/:id should return 404 for non-existent employee", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .get(`/api/v1/employees/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Employee not found");
  });

  it("GET /api/v1/employees/dni/:dni should return a single employee by DNI", async () => {
    const res = await request(app)
      .get(`/api/v1/employees/dni/${createdEmployee.dni}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("dni", createdEmployee.dni);
  });

  it("GET /api/v1/employees/dni/:dni should return 404 for non-existent employee DNI", async () => {
    const res = await request(app)
      .get("/api/v1/employees/dni/non-existent-dni")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Employee not found");
  });

  it("POST /api/v1/employees should create a new employee", async () => {
    const newEmployeeData = await global.factory.attrs("Employee", {
      departament_id: createdDepartment.id,
    });
    const res = await request(app)
      .post("/api/v1/employees")
      .set("Authorization", `Bearer ${token}`)
      .send(newEmployeeData); // Pass all necessary fields
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("name", newEmployeeData.name);

    const fetchedEmployee = await Employee.findByPk(res.body.id);
    expect(fetchedEmployee).not.toBeNull();
    expect(fetchedEmployee.dni).toBe(newEmployeeData.dni);
  });

  it("PUT /api/v1/employees/:id should update an existing employee", async () => {
    const updatedName = "Updated Employee Name";
    const res = await request(app)
      .put(`/api/v1/employees/${createdEmployee.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: updatedName,
        email: createdEmployee.email,
        dni: createdEmployee.dni,
        phone: createdEmployee.phone,
        address: createdEmployee.address,
        status: createdEmployee.status,
        hireDate: new Date(createdEmployee.hireDate)
          .toISOString()
          .split("T")[0],
        departament_id: createdEmployee.departament_id,
        job_title_id: createdEmployee.job_title_id,
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdEmployee.id);
    expect(res.body).toHaveProperty("name", updatedName);

    const fetchedEmployee = await Employee.findByPk(createdEmployee.id);
    expect(fetchedEmployee.name).toBe(updatedName);
  });

  it("PUT /api/v1/employees/:id should return 404 for non-existent employee", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .put(`/api/v1/employees/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated Name" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Employee not found");
  });

  it("DELETE /api/v1/employees/:id should delete an employee", async () => {
    const res = await request(app)
      .delete(`/api/v1/employees/${createdEmployee.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdEmployee.id);

    const fetchedEmployee = await Employee.findByPk(createdEmployee.id);
    expect(fetchedEmployee).toBeNull();
  });

  it("DELETE /api/v1/employees/:id should return 404 for non-existent employee", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .delete(`/api/v1/employees/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Employee not found");
  });
});
