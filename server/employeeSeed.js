import User from "./models/User.js";
import Department from "./models/Department.js";
import Employee from "./models/Employee.js";
import Salary from "./models/Salary.js";
import LeaveBalance from "./models/LeaveBalance.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL;

const connectWithRetry = async (retries = 5, delay = 3000) => {
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(MONGODB_URL, {
        serverApi: { version: "1", strict: false, deprecationErrors: false },
      });
      console.log("Connected to MongoDB");
      return;
    } catch (error) {
      console.log(`Connection attempt ${i + 1} failed: ${error.message}`);
      if (i < retries - 1) {
        console.log(`Retrying in ${delay / 1000}s...`);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  throw new Error("Failed to connect after all retries");
};

const seedEmployee = async () => {
  await connectWithRetry();
  try {
    // 1. Create employee user
    let empUser = await User.findOne({ email: "employee@gmail.com" });
    if (!empUser) {
      const hashPassword = await bcrypt.hash("employee", 10);
      empUser = await new User({
        name: "John Doe",
        email: "employee@gmail.com",
        password: hashPassword,
        role: "employee",
      }).save();
      console.log(`Employee user created: employee@gmail.com / employee`);
    } else {
      console.log(`Employee user already exists: employee@gmail.com`);
    }

    // 2. Create or find department
    let dept = await Department.findOne({ dep_name: "Engineering" });
    if (!dept) {
      dept = await new Department({
        dep_name: "Engineering",
        description: "Software engineering department",
      }).save();
      console.log("Department created: Engineering");
    } else {
      console.log("Department already exists: Engineering");
    }

    // 3. Create employee record
    let emp = await Employee.findOne({ userId: empUser._id });
    if (!emp) {
      emp = await new Employee({
        userId: empUser._id,
        employeeId: "EMP001",
        dob: new Date("1995-06-15"),
        gender: "male",
        maritalStatus: "single",
        designation: "Software Developer",
        department: dept._id,
        salary: 75000,
        status: "active",
      }).save();
      console.log("Employee record created: EMP001 - John Doe");
    } else {
      console.log("Employee record already exists for this user");
    }

    // 4. Create salary record
    let salary = await Salary.findOne({ employeeId: emp._id });
    if (!salary) {
      salary = await new Salary({
        employeeId: emp._id,
        baseSalary: 75000,
        allowances: 5000,
        deductions: 2000,
        effectiveDate: new Date("2025-01-01"),
        status: "active",
      });
      await salary.save();
      console.log("Salary record created: base $75,000 + $5,000 allowances - $2,000 deductions");
    } else {
      console.log("Salary record already exists");
    }

    // 5. Create leave balance
    let leaveBalance = await LeaveBalance.findOne({ employeeId: emp._id });
    if (!leaveBalance) {
      leaveBalance = await new LeaveBalance({
        employeeId: emp._id,
        sick: 12,
        casual: 12,
        paid: 10,
        unpaid: 0,
        year: new Date().getFullYear(),
      });
      await leaveBalance.save();
      console.log("Leave balance created: 12 sick, 12 casual, 10 paid");
    } else {
      console.log("Leave balance already exists");
    }

    console.log("\n=== Employee Account Ready ===");
    console.log("Email: employee@gmail.com");
    console.log("Password: employee");
    console.log("Role: employee");
    console.log("==============================");

    process.exit(0);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedEmployee();
