import request from "supertest";
import app from "../src/server.js";

import Contract from "../src/services/contract.service.js";

describe("Contract API", () => {
  let createdContract;
  let createdEmployee;
  let createdDepartment;
  let token;

  beforeEach(async () => {
    createdDepartment = await global.factory.create("Department");
    createdEmployee = await global.factory.create("Employee", {
      departament_id: createdDepartment.id,
    });
    createdContract = await global.factory.create("Contract", {
      employee_id: createdEmployee.id,
    });
    const adminUser = await global.factory.create("User", { role: "ADMIN" });
    token = global.generateAuthToken(adminUser);
  });

  afterAll(async () => {
    // Connection closing handled by setup.js
  });

  it("GET /api/v1/contracts should return all contracts", async () => {
    const res = await request(app)
      .get("/api/v1/contracts")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.find((c) => c.id === createdContract.id)).toBeTruthy();
  });

  it("GET /api/v1/contracts/:id should return a single contract", async () => {
    const res = await request(app)
      .get(`/api/v1/contracts/${createdContract.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdContract.id);
    expect(res.body).toHaveProperty("employee_id", createdContract.employee_id);
  });

  it("GET /api/v1/contracts/:id should return 404 for non-existent contract", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .get(`/api/v1/contracts/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Contract not found");
  });

  it("POST /api/v1/contracts should create a new contract", async () => {
    const newContractData = await global.factory.attrs("Contract", {
      employee_id: createdEmployee.id,
    });
    const res = await request(app)
      .post("/api/v1/contracts")
      .set("Authorization", `Bearer ${token}`)
      .send(newContractData); // Pass all necessary fields
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body).toHaveProperty("employee_id", newContractData.employee_id);

    const fetchedContract = await Contract.findByPk(res.body.id);
    expect(fetchedContract).not.toBeNull();
    // Use parseFloat or toString comparison for decimal/money types
    expect(parseFloat(fetchedContract.salary).toFixed(2)).toBe(
      parseFloat(newContractData.salary).toFixed(2),
    );
  });

  it("PUT /api/v1/contracts/:id should update an existing contract", async () => {
    const updatedSalary = "99999.99";
    const res = await request(app)
      .put(`/api/v1/contracts/${createdContract.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        employee_id: createdContract.employee_id,
        contract_type_id: createdContract.contract_type_id,
        start_date: createdContract.start_date,
        end_date: createdContract.end_date,
        salary: updatedSalary,
        status: createdContract.status,
      });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdContract.id);
    expect(res.body).toHaveProperty("salary", updatedSalary);

    const fetchedContract = await Contract.findByPk(createdContract.id);
    expect(fetchedContract.salary.toString()).toBe(updatedSalary);
  });

  it("PUT /api/v1/contracts/:id should return 404 for non-existent contract", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .put(`/api/v1/contracts/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ salary: "12345.67" });
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Contract not found");
  });

  it("DELETE /api/v1/contracts/:id should delete a contract", async () => {
    const res = await request(app)
      .delete(`/api/v1/contracts/${createdContract.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty("id", createdContract.id);

    const fetchedContract = await Contract.findByPk(createdContract.id);
    expect(fetchedContract).toBeNull();
  });

  it("DELETE /api/v1/contracts/:id should return 404 for non-existent contract", async () => {
    const nonExistentId = "00000000-0000-0000-0000-000000000000"; // Valid UUID
    const res = await request(app)
      .delete(`/api/v1/contracts/${nonExistentId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty("message", "Contract not found");
  });
});
