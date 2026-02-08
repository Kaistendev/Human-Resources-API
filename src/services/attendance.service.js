import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";

const Attendance = sequelize.define("Attendance", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  employee_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  checkIn: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  checkOut: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("PRESENT", "ABSENT", "LATE", "EARLY"),
    allowNull: false,
    defaultValue: "PRESENT",
  },
});

//crud attendance

export const createAttendance = async (data) => {
  return await Attendance.create(data);
};

export const getAllAttendances = async () => {
  return await Attendance.findAll();
};

export const getAttendanceById = async (id) => {
  return await Attendance.findByPk(id);
};

export const updateAttendance = async (id, data) => {
  const [updatedRows] = await Attendance.update(data, { where: { id } });
  if (updatedRows === 0) {
    return null; // No attendance found or updated
  }
  return await Attendance.findByPk(id); // Return the updated attendance
};

export const deleteAttendance = async (id) => {
  const attendanceToDelete = await Attendance.findByPk(id);
  if (!attendanceToDelete) {
    return null; // Attendance not found
  }
  await Attendance.destroy({ where: { id } });
  return attendanceToDelete; // Return the deleted attendance's data
};

export const getAttendanceByEmployeeId = async (employee_id) => {
  return await Attendance.findAll({ where: { employee_id } });
};

export default Attendance;
