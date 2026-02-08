import {
  createLeaveType,
  getAllLeaveTypes,
  getLeaveTypeById,
  updateLeaveType,
  deleteLeaveType,
  getLeaveTypeByName,
} from "../services/leaveType.service.js";
import { createLeaveTypeSchema, updateLeaveTypeSchema } from "../schemas/leaveType.schema.js"; // Import schemas
import { ZodError } from "zod"; // Import ZodError

export const createLeaveTypeController = async (req, res) => {
  try {
    const validatedData = createLeaveTypeSchema.parse(req.body); // Validate input
    const leaveType = await createLeaveType(validatedData);
    res.status(201).json(leaveType);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllLeaveTypesController = async (req, res) => {
  try {
    const leaveTypes = await getAllLeaveTypes();
    res.status(200).json(leaveTypes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeaveTypeByIdController = async (req, res) => {
  try {
    const leaveType = await getLeaveTypeById(req.params.id);
    if (!leaveType) {
      return res.status(404).json({ message: "LeaveType not found" });
    }
    res.status(200).json(leaveType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLeaveTypeController = async (req, res) => {
  try {
    const validatedData = updateLeaveTypeSchema.parse(req.body); // Validate input
    const leaveType = await updateLeaveType(req.params.id, validatedData);
    if (!leaveType) {
      return res.status(404).json({ message: "LeaveType not found" });
    }
    res.status(200).json(leaveType);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteLeaveTypeController = async (req, res) => {
  try {
    const leaveType = await deleteLeaveType(req.params.id);
    if (!leaveType) {
      return res.status(404).json({ message: "LeaveType not found" });
    }
    res.status(200).json(leaveType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeaveTypeByNameController = async (req, res) => {
  try {
    const leaveType = await getLeaveTypeByName(req.params.name);
    if (!leaveType) {
      return res.status(404).json({ message: "LeaveType not found with this name" });
    }
    res.status(200).json(leaveType);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
