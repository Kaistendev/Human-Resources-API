import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";

const LeaveType = sequelize.define("LeaveType", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  is_paid: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  max_days: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
});

//crud leaveType

export const createLeaveType = async (data) => {
  return await LeaveType.create(data);
};

export const getAllLeaveTypes = async () => {
  return await LeaveType.findAll();
};

export const getLeaveTypeById = async (id) => {
  return await LeaveType.findByPk(id);
};

export const updateLeaveType = async (id, data) => {
  const [updatedRows] = await LeaveType.update(data, { where: { id } });
  if (updatedRows === 0) {
    return null; // No leaveType found or updated
  }
  return await LeaveType.findByPk(id); // Return the updated leaveType
};

export const deleteLeaveType = async (id) => {
  const leaveTypeToDelete = await LeaveType.findByPk(id);
  if (!leaveTypeToDelete) {
    return null; // LeaveType not found
  }
  await LeaveType.destroy({ where: { id } });
  return leaveTypeToDelete; // Return the deleted leaveType's data
};

export const getLeaveTypeByName = async (name) => {
  return await LeaveType.findOne({ where: { name } });
};

export default LeaveType;
