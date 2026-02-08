import { DataTypes } from "sequelize"; // Corrected import for DataTypes
import sequelize from "../config/database.js"; // Corrected import for sequelize

const Contract = sequelize.define("Contract", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  employee_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  contract_type_id: {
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
  salary: {
    type: DataTypes.DECIMAL,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
    allowNull: false,
    defaultValue: "ACTIVE",
  },
});

//crud contracts

export const createContract = async (data) => {
  return await Contract.create(data);
};

export const getAllContracts = async () => {
  return await Contract.findAll();
};

export const getContractById = async (id) => {
  return await Contract.findByPk(id);
};

export const updateContract = async (id, data) => {
  const [updatedRows] = await Contract.update(data, { where: { id } });
  if (updatedRows === 0) {
    return null; // No contract found or updated
  }
  return await Contract.findByPk(id); // Return the updated contract
};

export const deleteContract = async (id) => {
  const contractToDelete = await Contract.findByPk(id);
  if (!contractToDelete) {
    return null; // Contract not found
  }
  await Contract.destroy({ where: { id } });
  return contractToDelete; // Return the deleted contract's data
};

export default Contract;
