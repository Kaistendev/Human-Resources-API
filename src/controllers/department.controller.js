import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from "../services/department.service.js";
import { createDepartmentSchema, updateDepartmentSchema } from "../schemas/department.schema.js"; // Import schemas
import { ZodError } from "zod"; // Import ZodError

export const createDepartmentController = async (req, res) => {
  try {
    const validatedData = createDepartmentSchema.parse(req.body); // Validate input
    const department = await createDepartment(validatedData);
    res.status(201).json(department);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllDepartmentsController = async (req, res) => {
  try {
    const departments = await getAllDepartments();
    res.status(200).json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDepartmentByIdController = async (req, res) => {
  try {
    const department = await getDepartmentById(req.params.id);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.status(200).json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDepartmentController = async (req, res) => {
  try {
    const validatedData = updateDepartmentSchema.parse(req.body); // Validate input
    const department = await updateDepartment(req.params.id, validatedData);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.status(200).json(department);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteDepartmentController = async (req, res) => {
  try {
    const department = await deleteDepartment(req.params.id);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.status(200).json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};