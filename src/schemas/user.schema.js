import { z } from "zod";

const UserRoleEnum = z.enum(["ADMIN", "EMPLOYEE", "MANAGER"]);

export const createUserSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .max(50, "Username cannot exceed 50 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(100, "Password cannot exceed 100 characters"),
  email: z
    .string()
    .email("Invalid email format")
    .max(255, "Email cannot exceed 255 characters")
    .or(z.literal(""))
    .nullable()
    .optional(),
  role: UserRoleEnum.default("EMPLOYEE"),
  employee_id: z
    .string()
    .uuid("Invalid employee ID format")
    .or(z.literal(""))
    .nullable()
    .optional(),
});

export const updateUserSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters long")
      .max(50, "Username cannot exceed 50 characters")
      .optional(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(100, "Password cannot exceed 100 characters")
      .optional(),
    email: z
      .string()
      .email("Invalid email format")
      .max(255, "Email cannot exceed 255 characters")
      .or(z.literal(""))
      .nullable()
      .optional(),
    role: UserRoleEnum.optional(),
    employee_id: z
      .string()
      .uuid("Invalid employee ID format")
      .or(z.literal(""))
      .nullable()
      .optional(),
  })
  .partial(); // Make all fields optional for update

export const loginUserSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});
