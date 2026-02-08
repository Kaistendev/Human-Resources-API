import sequelize from "../src/config/database.js";
import { factory, SequelizeAdapter } from "factory-girl";
import { faker } from "@faker-js/faker";
import jwt from "jsonwebtoken";

// Import Sequelize models
import Employee from "../src/services/employee.service.js";
import Department from "../src/services/department.service.js";
import Contract from "../src/services/contract.service.js";
import Attendance from "../src/services/attendance.service.js";
import LeaveType from "../src/services/leaveType.service.js";
import LeaveRequest from "../src/services/LeaveRequest.service.js";
import User from "../src/services/user.service.js";

// Setup FactoryGirl with Sequelize adapter
factory.setAdapter(new SequelizeAdapter());

// Define Department Factory
factory.define("Department", Department, {
  id: () => faker.string.uuid(),
  name: () => `${faker.commerce.department()} ${faker.string.alphanumeric(5)}`,
  description: () => faker.lorem.sentence(),
});

// Define Employee Factory
factory.define("Employee", Employee, {
  id: () => faker.string.uuid(),
  dni: () => faker.string.numeric(8),
  name: () => faker.person.fullName(),
  email: () => faker.internet.email(),
  phone: () => faker.string.numeric(10),
  address: () => faker.location.streetAddress(),
  status: () =>
    faker.helpers.arrayElement([
      "ACTIVE",
      "INACTIVE",
      "ON_LEAVE",
      "RESIGNED",
      "TERMINATED",
    ]),
  hireDate: () => faker.date.past().toISOString().split("T")[0],
  departament_id: factory.assoc("Department", "id"),
  job_title_id: () => faker.string.uuid(),
});

// Define Contract Factory
factory.define("Contract", Contract, {
  id: () => faker.string.uuid(),
  employee_id: factory.assoc("Employee", "id"),
  contract_type_id: () => faker.string.uuid(),
  start_date: () => faker.date.past().toISOString().split("T")[0],
  end_date: () => faker.date.future().toISOString().split("T")[0],
  salary: () => faker.finance.amount({ min: 20000, max: 100000, dec: 2 }),
  status: () => faker.helpers.arrayElement(["ACTIVE", "INACTIVE"]),
});

// Define Attendance Factory
factory.define("Attendance", Attendance, {
  id: () => faker.string.uuid(),
  employee_id: factory.assoc("Employee", "id"),
  date: () => faker.date.recent().toISOString().split("T")[0],
  checkIn: () =>
    faker.date.recent().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  checkOut: () =>
    faker.date.recent().toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  status: () =>
    faker.helpers.arrayElement(["PRESENT", "ABSENT", "LATE", "EARLY"]),
});

// Define LeaveType Factory
factory.define("LeaveType", LeaveType, {
  id: () => faker.string.uuid(),
  name: () => faker.lorem.word(),
  is_paid: () => faker.datatype.boolean(),
  max_days: () => faker.number.int({ min: 1, max: 30 }),
});

// Define LeaveRequest Factory
factory.define("LeaveRequest", LeaveRequest, {
  id: () => faker.string.uuid(),
  employee_id: factory.assoc("Employee", "id"),
  leave_type_id: factory.assoc("LeaveType", "id"),
  start_date: () => faker.date.recent().toISOString().split("T")[0],
  end_date: () => faker.date.future().toISOString().split("T")[0],
  reason: () => faker.lorem.sentence(),
  status: () => faker.helpers.arrayElement(["PENDING", "APPROVED", "REJECTED"]),
  approved_by: () => faker.string.uuid(),
});

// Define User Factory
factory.define("User", User, {
  id: () => faker.string.uuid(),
  username: () => `${faker.internet.userName()}${faker.string.alphanumeric(4)}`, // Ensure uniqueness
  password: () => faker.internet.password({ length: 12 }),
  email: () => `${faker.internet.email()}${faker.string.alphanumeric(4)}`, // Ensure uniqueness
  role: () => faker.helpers.arrayElement(["ADMIN", "EMPLOYEE", "MANAGER"]),
  employee_id: null, // Can be associated later, or left null
});

// Make factory and sequelize available globally for tests
global.factory = factory;
global.sequelize = sequelize;

global.generateAuthToken = (user) => {
  const payload = {
    user: {
      id: user.id,
      role: user.role,
    },
  };
  return jwt.sign(payload, process.env.JWT_SECRET || "secret", {
    expiresIn: "1h",
  });
};

// Setup before all tests
beforeAll(async () => {
  try {
    await sequelize.sync({ force: true });
    console.log("Database synchronized and tables recreated for testing.");
  } catch (error) {
    console.error("Error during Jest setup:", error);
    throw error;
  }
});

// Clean database before each test
beforeEach(async () => {
  try {
    await sequelize.truncate({ cascade: true, restartIdentity: true });
  } catch (error) {
    console.error("Error cleaning database:", error);
  }
});

// Cleanup after all tests
afterAll(async () => {
  try {
    await sequelize.close();
    console.log("Database connection closed after tests.");
  } catch (error) {
    console.error("Error closing database connection:", error);
  }
});
