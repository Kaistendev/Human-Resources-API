import {
  createLeaveRequest,
  getAllLeaveRequests,
  getLeaveRequestById,
  updateLeaveRequest,
  deleteLeaveRequest,
  getLeaveRequestByEmployeeId,
} from "../services/LeaveRequest.service.js";
import { createLeaveRequestSchema, updateLeaveRequestSchema } from "../schemas/leaveRequest.schema.js"; // Import schemas
import { ZodError } from "zod"; // Import ZodError

export const createLeaveRequestController = async (req, res) => {
  try {
    const validatedData = createLeaveRequestSchema.parse(req.body); // Validate input
    const leaveRequest = await createLeaveRequest(validatedData);
    res.status(201).json(leaveRequest);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllLeaveRequestsController = async (req, res) => {
  try {
    const leaveRequests = await getAllLeaveRequests();
    res.status(200).json(leaveRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeaveRequestByIdController = async (req, res) => {
  try {
    const leaveRequest = await getLeaveRequestById(req.params.id);
    if (!leaveRequest) {
      return res.status(404).json({ message: "LeaveRequest not found" });
    }
    res.status(200).json(leaveRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLeaveRequestController = async (req, res) => {
  try {
    const validatedData = updateLeaveRequestSchema.parse(req.body); // Validate input
    const leaveRequest = await updateLeaveRequest(req.params.id, validatedData);
    if (!leaveRequest) {
      return res.status(404).json({ message: "LeaveRequest not found" });
    }
    res.status(200).json(leaveRequest);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteLeaveRequestController = async (req, res) => {
  try {
    const leaveRequest = await deleteLeaveRequest(req.params.id);
    if (!leaveRequest) {
      return res.status(404).json({ message: "LeaveRequest not found" });
    }
    res.status(200).json(leaveRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeaveRequestByEmployeeIdController = async (req, res) => {
  try {
    const leaveRequests = await getLeaveRequestByEmployeeId(req.params.employee_id);
    if (!leaveRequests || leaveRequests.length === 0) {
      return res.status(404).json({ message: "No leave requests found for this employee" });
    }
    res.status(200).json(leaveRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
