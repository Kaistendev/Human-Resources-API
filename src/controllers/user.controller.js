import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserByUsername,
  comparePassword,
} from "../services/user.service.js";
import {
  createUserSchema,
  updateUserSchema,
  loginUserSchema,
} from "../schemas/user.schema.js";
import { ZodError } from "zod";
import jwt from "jsonwebtoken";

export const createUserController = async (req, res) => {
  try {
    const validatedData = createUserSchema.parse(req.body);
    const user = await createUser(validatedData);
    // Exclude password from response
    const { password, ...userWithoutPassword } = user.toJSON();
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.errors || error.issues || [];
      console.log("Validation Error (Create):", errors);
      return res.status(400).json({ message: "Validation error", errors });
    }
    // Handle unique constraint errors (e.g., username or email already exists)
    if (error.name === "SequelizeUniqueConstraintError") {
      return res
        .status(409)
        .json({ message: "User with this username or email already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsersController = async (req, res) => {
  try {
    const users = await getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserByIdController = async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserController = async (req, res) => {
  try {
    const validatedData = updateUserSchema.parse(req.body);
    const user = await updateUser(req.params.id, validatedData);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.errors || error.issues || [];
      console.log("Validation Error (Update):", errors);
      return res.status(400).json({ message: "Validation error", errors });
    }
    // Handle unique constraint errors if username/email is updated to an existing one
    if (error.name === "SequelizeUniqueConstraintError") {
      return res
        .status(409)
        .json({ message: "User with this username or email already exists" });
    }
    res.status(500).json({ message: error.message });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const user = await deleteUser(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUserController = async (req, res) => {
  try {
    const validatedData = loginUserSchema.parse(req.body);
    const { username, password } = validatedData;

    const user = await getUserByUsername(username);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT Token
    const payload = {
      user: {
        id: user.id,
        role: user.role,
        employee_id: user.employee_id,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "1h" }, // Token expires in 1 hour
      (err, token) => {
        if (err) throw err;
        const { password: userPassword, ...userWithoutPassword } =
          user.toJSON();
        res.status(200).json({
          message: "Login successful",
          token,
          user: userWithoutPassword,
        });
      },
    );
  } catch (error) {
    if (error instanceof ZodError) {
      const errors = error.errors || error.issues || [];
      console.log("Validation Error (Login):", errors);
      return res.status(400).json({ message: "Validation error", errors });
    }
    console.error(error.message);
    res.status(500).json({ message: "Server Error" });
  }
};
