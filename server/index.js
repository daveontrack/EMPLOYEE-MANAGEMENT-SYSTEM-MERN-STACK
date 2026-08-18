import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.js";
import departmentRouter from "./routes/department.js";
import employeeRouter from "./routes/employee.js";
import leaveRouter from "./routes/leave.js";
import attendanceRouter from "./routes/attendance.js";
import salaryRouter from "./routes/salary.js";
import payslipRouter from "./routes/payslip.js";
import announcementRouter from "./routes/announcement.js";
import notificationRouter from "./routes/notification.js";
import documentRouter from "./routes/document.js";
import goalRouter from "./routes/goal.js";
import auditLogRouter from "./routes/auditLog.js";
import leaveBalanceRouter from "./routes/leaveBalance.js";
import connectToDatabase from "./db/db.js";
import path from "path";
import { fileURLToPath } from "url";

connectToDatabase();
const app = express();

app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/api/auth", authRouter);
app.use("/api/department", departmentRouter);
app.use("/api/employee", employeeRouter);
app.use("/api/leave", leaveRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/salary", salaryRouter);
app.use("/api/payslip", payslipRouter);
app.use("/api/announcement", announcementRouter);
app.use("/api/notification", notificationRouter);
app.use("/api/document", documentRouter);
app.use("/api/goal", goalRouter);
app.use("/api/audit-log", auditLogRouter);
app.use("/api/leave-balance", leaveBalanceRouter);
app.use("/public/uploads", express.static(path.join(__dirname, "public/uploads")));
app.use("/public/documents", express.static(path.join(__dirname, "public/documents")));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
