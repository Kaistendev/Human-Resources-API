import sequelize from "../config/database.js";
import { DataTypes } from "sequelize";
import bcrypt from "bcryptjs"; // For password hashing

const User = sequelize.define("User", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true, // Not all users might have an email initially
    unique: true,
  },
  role: {
    type: DataTypes.ENUM("ADMIN", "EMPLOYEE", "MANAGER"),
    allowNull: false,
    defaultValue: "EMPLOYEE",
  },
  employee_id: {
    type: DataTypes.UUID,
    allowNull: true, // A user might not be an employee initially, or vice versa
    unique: true, // One user per employee, one employee per user
    // Consider adding a foreign key constraint here if Employee model is defined in the same context
  },
});

// Hash password before saving the user
User.beforeCreate(async (user) => {
  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(user.password, salt);
});

User.beforeUpdate(async (user) => {
  if (user.changed("password")) {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
  }
});

// CRUD operations for User
export const createUser = async (userData) => {
  return await User.create(userData);
};

export const getAllUsers = async () => {
  return await User.findAll({ attributes: { exclude: ["password"] } }); // Exclude password from general queries
};

export const getUserById = async (id) => {
  return await User.findByPk(id, { attributes: { exclude: ["password"] } });
};

export const updateUser = async (id, userData) => {
  const [updatedRows] = await User.update(userData, {
    where: { id },
    individualHooks: true,
  });
  if (updatedRows === 0) {
    return null;
  }
  return await User.findByPk(id, { attributes: { exclude: ["password"] } });
};

export const deleteUser = async (id) => {
  const userToDelete = await User.findByPk(id);
  if (!userToDelete) {
    return null;
  }
  await User.destroy({ where: { id } });
  return userToDelete; // Return the deleted user's data (without password)
};

export const getUserByUsername = async (username) => {
  return await User.findOne({ where: { username } }); // Include password for authentication
};

export const comparePassword = async (candidatePassword, hash) => {
  return await bcrypt.compare(candidatePassword, hash);
};

export default User;
