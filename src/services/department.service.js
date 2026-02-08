import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Department = sequelize.define("Department", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

// CRUD operations for Department
export const createDepartment = async (data) => {
  return await Department.create(data);
};

export const getAllDepartments = async () => {
  return await Department.findAll();
};

export const getDepartmentById = async (id) => {
  return await Department.findByPk(id);
};

export const updateDepartment = async (id, data) => {
  const [updatedRows] = await Department.update(data, { where: { id } });
  if (updatedRows === 0) {
    return null;
  }
  return await Department.findByPk(id);
};

export const deleteDepartment = async (id) => {
  const departmentToDelete = await Department.findByPk(id);
  if (!departmentToDelete) {
    return null;
  }
  await Department.destroy({ where: { id } });
  return departmentToDelete;
};

export default Department;