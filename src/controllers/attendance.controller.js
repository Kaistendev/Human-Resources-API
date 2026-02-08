import {
  createAttendance,
  getAllAttendances,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
  getAttendanceByEmployeeId,
} from "../services/attendance.service.js";
import { createAttendanceSchema, updateAttendanceSchema } from "../schemas/attendance.schema.js"; // Import schemas
import { ZodError } from "zod"; // Import ZodError

export const createAttendanceController = async (req, res) => {
  try {
    const validatedData = createAttendanceSchema.parse(req.body); // Validate input
    const attendance = await createAttendance(validatedData);
    res.status(201).json(attendance);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllAttendancesController = async (req, res) => {
  try {
    const attendances = await getAllAttendances();
    res.status(200).json(attendances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendanceByIdController = async (req, res) => {
  try {
    const attendance = await getAttendanceById(req.params.id);
    if (!attendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }
    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAttendanceController = async (req, res) => {
  try {
    const validatedData = updateAttendanceSchema.parse(req.body); // Validate input
    const attendance = await updateAttendance(req.params.id, validatedData);
    if (!attendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }
    res.status(200).json(attendance);
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({ message: "Validation error", errors: error.errors });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteAttendanceController = async (req, res) => {
  try {
    const attendance = await deleteAttendance(req.params.id);
    if (!attendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }
    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendanceByEmployeeIdController = async (req, res) => {
  try {
    const attendances = await getAttendanceByEmployeeId(req.params.employee_id);
    if (!attendances || attendances.length === 0) {
      return res.status(404).json({ message: "No attendance records found for this employee" });
    }
    res.status(200).json(attendances);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
