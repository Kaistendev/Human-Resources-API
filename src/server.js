import express from "express";
import cors from "cors";
import helmet from "helmet";
import employeeRoutes from "./routes/employee.routes.js";
import departmentRoutes from "./routes/department.routes.js";
import contractRoutes from "./routes/contract.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import leaveTypeRoutes from "./routes/leaveType.routes.js";
import leaveRequestRoutes from "./routes/leaveRequest.routes.js";
import userRoutes from "./routes/user.routes.js"; // Import user routes
import authRoutes from "./routes/auth.routes.js"; // Import auth routes

const app = express();

app.use(cors());
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/v1/employees", employeeRoutes);
app.use("/api/v1/departments", departmentRoutes);
app.use("/api/v1/contracts", contractRoutes);
app.use("/api/v1/attendances", attendanceRoutes);
app.use("/api/v1/leave-types", leaveTypeRoutes);
app.use("/api/v1/leave-requests", leaveRequestRoutes);
app.use("/api/v1/users", userRoutes); // Use user routes
app.use("/api/v1/auth", authRoutes); // Use auth routes

export default app;
