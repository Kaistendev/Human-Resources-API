import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";

const LeaveRequest = sequelize.define("LeaveRequest", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  employee_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  leave_type_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  start_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  end_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("PENDING", "APPROVED", "REJECTED"),
    allowNull: false,
    defaultValue: "PENDING",
  },
  approved_by: {
    type: DataTypes.UUID,
    allowNull: false,
  },
});

//crud leaveRequest

export const createLeaveRequest = async (data) => {
  return await LeaveRequest.create(data);
};

export const getAllLeaveRequests = async () => {
  return await LeaveRequest.findAll();
};

export const getLeaveRequestById = async (id) => {
  return await LeaveRequest.findByPk(id);
};

export const updateLeaveRequest = async (id, data) => {
  const [updatedRows] = await LeaveRequest.update(data, { where: { id } });
  if (updatedRows === 0) {
    return null; // No leaveRequest found or updated
  }
  return await LeaveRequest.findByPk(id); // Return the updated leaveRequest
};

export const deleteLeaveRequest = async (id) => {
  const leaveRequestToDelete = await LeaveRequest.findByPk(id);
  if (!leaveRequestToDelete) {
    return null; // LeaveRequest not found
  }
  await LeaveRequest.destroy({ where: { id } });
  return leaveRequestToDelete; // Return the deleted leaveRequest's data
};

export const getLeaveRequestByEmployeeId = async (employee_id) => {
  return await LeaveRequest.findAll({ where: { employee_id } });
};

export default LeaveRequest;
