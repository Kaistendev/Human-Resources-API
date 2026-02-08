import { DataTypes } from "sequelize"; // Corrected import for DataTypes
import sequelize from "../config/database.js"; // Corrected import for sequelize

const Employee = sequelize.define("Employee", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  dni: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM(
      "ACTIVE",
      "INACTIVE",
      "ON_LEAVE",
      "RESIGNED",
      "TERMINATED",
    ),
    allowNull: false,
    defaultValue: "ACTIVE",
  },
  hireDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  departament_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  job_title_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
});

//crud employees

export const createEmployee = async (data) => {
  return await Employee.create(data);
};

export const getAllEmployees = async () => {
  return await Employee.findAll();
};

export const getEmployeeById = async (id) => {
  return await Employee.findByPk(id);
};

export const updateEmployee = async (id, data) => {
  const [updatedRows] = await Employee.update(data, { where: { id } });
  if (updatedRows === 0) {
    return null; // No employee found or updated
  }
  return await Employee.findByPk(id); // Return the updated employee
};

export const deleteEmployee = async (id) => {
  const employeeToDelete = await Employee.findByPk(id);
  if (!employeeToDelete) {
    return null; // Employee not found
  }
  await Employee.destroy({ where: { id } });
  return employeeToDelete; // Return the deleted employee's data
};

export const getEmployeeByDni = async (dni) => {
  return await Employee.findOne({ where: { dni } });
};

export default Employee;
