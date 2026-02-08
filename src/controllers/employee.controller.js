import {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeeByDni,
} from "../services/employee.service.js";
import { createEmployeeSchema, updateEmployeeSchema } from "../schemas/employee.schema.js"; // Import schemas
import { ZodError } from "zod"; // Import ZodError

export const createEmployeeController = async (req, res) => {
  try {
    const validatedData = createEmployeeSchema.parse(req.body); // Validate input
    const employee = await createEmployee(validatedData);
    res.status(201).json(employee);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllEmployeesController = async (req, res) => {
  try {
    const employees = await getAllEmployees();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployeeByIdController = async (req, res) => {
  try {
    const employee = await getEmployeeById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEmployeeController = async (req, res) => {
  try {
    const validatedData = updateEmployeeSchema.parse(req.body); // Validate input
    const employee = await updateEmployee(req.params.id, validatedData);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteEmployeeController = async (req, res) => {
  try {
    const employee = await deleteEmployee(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEmployeeByDniController = async (req, res) => {
  try {
    const employee = await getEmployeeByDni(req.params.dni);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
