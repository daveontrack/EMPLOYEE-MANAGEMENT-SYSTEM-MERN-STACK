import User from "./models/User.js";
import Department from "./models/Department.js";
import Employee from "./models/Employee.js";
import Salary from "./models/Salary.js";
import LeaveBalance from "./models/LeaveBalance.js";
import Leave from "./models/Leave.js";
import Attendance from "./models/Attendance.js";
import Announcement from "./models/Announcement.js";
import Document from "./models/Document.js";
import Goal from "./models/Goal.js";
import AuditLog from "./models/AuditLog.js";
import Notification from "./models/Notification.js";
import Payslip from "./models/Payslip.js";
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

const seedAll = async () => {
  await connectWithRetry();
  try {
    // ─────────────────────────────────────────────
    // 1. USERS
    // ─────────────────────────────────────────────
    const hashPassword = await bcrypt.hash("password123", 10);

    const usersData = [
      { name: "Admin User", email: "admin@gmail.com", password: hashPassword, role: "admin" },
      { name: "HR User", email: "hr@gmail.com", password: hashPassword, role: "hr" },
      { name: "John Doe", email: "john@gmail.com", password: hashPassword, role: "employee" },
      { name: "Jane Smith", email: "jane@gmail.com", password: hashPassword, role: "employee" },
      { name: "Mike Johnson", email: "mike@gmail.com", password: hashPassword, role: "employee" },
      { name: "Sarah Williams", email: "sarah@gmail.com", password: hashPassword, role: "employee" },
      { name: "Tom Brown", email: "tom@gmail.com", password: hashPassword, role: "employee" },
      { name: "Emily Davis", email: "emily@gmail.com", password: hashPassword, role: "employee" },
    ];

    const users = [];
    for (const u of usersData) {
      let user = await User.findOne({ email: u.email });
      if (!user) {
        user = await new User(u).save();
        console.log(`User created: ${u.email} (${u.role})`);
      } else {
        console.log(`User exists: ${u.email}`);
      }
      users.push(user);
    }

    const adminUser = users[0];
    const hrUser = users[1];
    const employeeUsers = users.slice(2);

    // ─────────────────────────────────────────────
    // 2. DEPARTMENTS
    // ─────────────────────────────────────────────
    const deptsData = [
      { dep_name: "Engineering", description: "Software engineering and development" },
      { dep_name: "Marketing", description: "Marketing and brand management" },
      { dep_name: "Human Resources", description: "People operations and recruitment" },
      { dep_name: "Finance", description: "Financial planning and accounting" },
      { dep_name: "Design", description: "UI/UX and product design" },
    ];

    const departments = [];
    for (const d of deptsData) {
      let dept = await Department.findOne({ dep_name: d.dep_name });
      if (!dept) {
        dept = await new Department(d).save();
        console.log(`Department created: ${d.dep_name}`);
      } else {
        console.log(`Department exists: ${d.dep_name}`);
      }
      departments.push(dept);
    }

    // ─────────────────────────────────────────────
    // 3. EMPLOYEES
    // ─────────────────────────────────────────────
    const employeesData = [
      { userId: employeeUsers[0]._id, employeeId: "EMP001", dob: new Date("1995-06-15"), gender: "male", maritalStatus: "single", designation: "Software Developer", department: departments[0]._id, salary: 75000, status: "active" },
      { userId: employeeUsers[1]._id, employeeId: "EMP002", dob: new Date("1992-03-22"), gender: "female", maritalStatus: "married", designation: "Marketing Manager", department: departments[1]._id, salary: 80000, status: "active" },
      { userId: employeeUsers[2]._id, employeeId: "EMP003", dob: new Date("1998-11-10"), gender: "male", maritalStatus: "single", designation: "HR Specialist", department: departments[2]._id, salary: 65000, status: "active" },
      { userId: employeeUsers[3]._id, employeeId: "EMP004", dob: new Date("1990-07-04"), gender: "female", maritalStatus: "married", designation: "Financial Analyst", department: departments[3]._id, salary: 72000, status: "active" },
      { userId: employeeUsers[4]._id, employeeId: "EMP005", dob: new Date("1996-01-18"), gender: "male", maritalStatus: "single", designation: "UI/UX Designer", department: departments[4]._id, salary: 70000, status: "active" },
      { userId: employeeUsers[5]._id, employeeId: "EMP006", dob: new Date("1993-09-25"), gender: "female", maritalStatus: "divorced", designation: "Senior Developer", department: departments[0]._id, salary: 95000, status: "active" },
    ];

    const employees = [];
    for (const e of employeesData) {
      let emp = await Employee.findOne({ employeeId: e.employeeId });
      if (!emp) {
        emp = await new Employee(e).save();
        console.log(`Employee created: ${e.employeeId} - ${e.designation}`);
      } else {
        console.log(`Employee exists: ${e.employeeId}`);
      }
      employees.push(emp);
    }

    // ─────────────────────────────────────────────
    // 4. SALARIES
    // ─────────────────────────────────────────────
    for (const emp of employees) {
      let salary = await Salary.findOne({ employeeId: emp._id, status: "active" });
      if (!salary) {
        salary = await new Salary({
          employeeId: emp._id,
          baseSalary: emp.salary,
          allowances: Math.round(emp.salary * 0.1),
          deductions: Math.round(emp.salary * 0.05),
          effectiveDate: new Date("2025-01-01"),
          status: "active",
        });
        await salary.save();
        console.log(`Salary created for ${emp.employeeId}`);
      } else {
        console.log(`Salary exists for ${emp.employeeId}`);
      }
    }

    // ─────────────────────────────────────────────
    // 5. LEAVE BALANCES
    // ─────────────────────────────────────────────
    for (const emp of employees) {
      let lb = await LeaveBalance.findOne({ employeeId: emp._id, year: new Date().getFullYear() });
      if (!lb) {
        await new LeaveBalance({
          employeeId: emp._id,
          sick: 12,
          casual: 12,
          paid: 10,
          unpaid: 0,
          year: new Date().getFullYear(),
        }).save();
        console.log(`Leave balance created for ${emp.employeeId}`);
      } else {
        console.log(`Leave balance exists for ${emp.employeeId}`);
      }
    }

    // ─────────────────────────────────────────────
    // 6. LEAVES
    // ─────────────────────────────────────────────
    const leavesData = [
      { employeeId: employees[0]._id, leaveType: "sick", startDate: new Date("2025-08-01"), endDate: new Date("2025-08-03"), reason: "Flu and fever", status: "approved" },
      { employeeId: employees[1]._id, leaveType: "casual", startDate: new Date("2025-08-10"), endDate: new Date("2025-08-12"), reason: "Family event", status: "approved" },
      { employeeId: employees[2]._id, leaveType: "paid", startDate: new Date("2025-08-15"), endDate: new Date("2025-08-20"), reason: "Vacation trip", status: "pending" },
      { employeeId: employees[3]._id, leaveType: "sick", startDate: new Date("2025-07-20"), endDate: new Date("2025-07-21"), reason: "Dental appointment", status: "approved" },
      { employeeId: employees[4]._id, leaveType: "unpaid", startDate: new Date("2025-09-01"), endDate: new Date("2025-09-05"), reason: "Personal reasons", status: "rejected" },
      { employeeId: employees[5]._id, leaveType: "casual", startDate: new Date("2025-08-25"), endDate: new Date("2025-08-26"), reason: "House moving", status: "pending" },
    ];

    for (const l of leavesData) {
      let existing = await Leave.findOne({ employeeId: l.employeeId, startDate: l.startDate });
      if (!existing) {
        await new Leave(l).save();
        console.log(`Leave created: ${l.leaveType} (${l.status})`);
      }
    }

    // ─────────────────────────────────────────────
    // 7. ATTENDANCE
    // ─────────────────────────────────────────────
    const today = new Date();
    for (const emp of employees) {
      for (let i = 0; i < 10; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);

        const existing = await Attendance.findOne({ employeeId: emp._id, date });
        if (!existing) {
          const statuses = ["present", "present", "present", "present", "half-day"];
          const status = statuses[Math.floor(Math.random() * statuses.length)];
          const checkIn = new Date(date);
          checkIn.setHours(9 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));
          const checkOut = new Date(date);
          checkOut.setHours(17 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));

          await new Attendance({
            employeeId: emp._id,
            date,
            checkIn,
            checkOut: status === "half-day" ? new Date(checkIn.getTime() + 4 * 60 * 60 * 1000) : checkOut,
            status,
          }).save();
        }
      }
    }
    console.log("Attendance records created (10 days per employee)");

    // ─────────────────────────────────────────────
    // 8. ANNOUNCEMENTS
    // ─────────────────────────────────────────────
    const announcementsData = [
      { title: "Company Holiday", message: "Office will be closed on August 25th for the national holiday.", targetAudience: "all", createdBy: adminUser._id },
      { title: "New Policy Update", message: "Remote work policy has been updated. Please check the employee handbook.", targetAudience: "all", createdBy: hrUser._id },
      { title: "Team Building Event", message: "Join us for a team building event on September 5th!", targetAudience: "employee", createdBy: hrUser._id },
      { title: "Q3 Goals Reminder", message: "Please submit your Q3 goal reviews by end of this month.", targetAudience: "employee", createdBy: adminUser._id },
      { title: "System Maintenance", message: "The HR system will be under maintenance this Saturday from 2AM to 6AM.", targetAudience: "all", createdBy: adminUser._id },
    ];

    for (const a of announcementsData) {
      let existing = await Announcement.findOne({ title: a.title });
      if (!existing) {
        await new Announcement(a).save();
        console.log(`Announcement created: ${a.title}`);
      }
    }

    // ─────────────────────────────────────────────
    // 9. DOCUMENTS
    // ─────────────────────────────────────────────
    const documentsData = [
      { employeeId: employees[0]._id, fileName: "ID_Proof.pdf", fileUrl: "/uploads/documents/ID_Proof.pdf", documentType: "id", description: "Government ID proof" },
      { employeeId: employees[0]._id, fileName: "Employment_Contract.pdf", fileUrl: "/uploads/documents/Employment_Contract.pdf", documentType: "contract", description: "Signed employment contract" },
      { employeeId: employees[1]._id, fileName: "Degree_Certificate.pdf", fileUrl: "/uploads/documents/Degree_Certificate.pdf", documentType: "certificate", description: "MBA degree certificate" },
      { employeeId: employees[2]._id, fileName: "Resume.pdf", fileUrl: "/uploads/documents/Resume.pdf", documentType: "other", description: "Updated resume" },
      { employeeId: employees[3]._id, fileName: "Tax_Form.pdf", fileUrl: "/uploads/documents/Tax_Form.pdf", documentType: "other", description: "Tax declaration form" },
      { employeeId: employees[4]._id, fileName: "Portfolio.pdf", fileUrl: "/uploads/documents/Portfolio.pdf", documentType: "other", description: "Design portfolio" },
      { employeeId: employees[5]._id, fileName: "ID_Proof.pdf", fileUrl: "/uploads/documents/ID_Proof_006.pdf", documentType: "id", description: "Driver's license" },
    ];

    for (const d of documentsData) {
      let existing = await Document.findOne({ employeeId: d.employeeId, fileName: d.fileName });
      if (!existing) {
        await new Document(d).save();
        console.log(`Document created: ${d.fileName}`);
      }
    }

    // ─────────────────────────────────────────────
    // 10. GOALS
    // ─────────────────────────────────────────────
    const goalsData = [
      { employeeId: employees[0]._id, title: "Complete API Refactoring", description: "Refactor the legacy REST API to use GraphQL", targetDate: new Date("2025-09-30"), status: "in-progress", reviewedBy: adminUser._id },
      { employeeId: employees[0]._id, title: "Learn TypeScript Advanced", description: "Complete advanced TypeScript course", targetDate: new Date("2025-10-15"), status: "not-started" },
      { employeeId: employees[1]._id, title: "Launch Marketing Campaign", description: "Plan and execute Q4 marketing campaign", targetDate: new Date("2025-10-01"), status: "in-progress", reviewedBy: hrUser._id },
      { employeeId: employees[2]._id, title: "Employee Onboarding Process", description: "Improve the new employee onboarding流程", targetDate: new Date("2025-08-31"), status: "completed", rating: 4, reviewComments: "Well done, process improved significantly" },
      { employeeId: employees[3]._id, title: "Budget Report Q3", description: "Prepare and submit Q3 financial budget report", targetDate: new Date("2025-09-15"), status: "in-progress" },
      { employeeId: employees[4]._id, title: "Redesign Dashboard", description: "Redesign the main dashboard UI/UX", targetDate: new Date("2025-11-01"), status: "not-started" },
      { employeeId: employees[5]._id, title: "Mentor Junior Developers", description: "Mentor 2 junior developers for 3 months", targetDate: new Date("2025-12-01"), status: "in-progress", reviewedBy: adminUser._id, rating: 5, reviewComments: "Excellent mentorship skills" },
    ];

    for (const g of goalsData) {
      let existing = await Goal.findOne({ employeeId: g.employeeId, title: g.title });
      if (!existing) {
        await new Goal(g).save();
        console.log(`Goal created: ${g.title}`);
      }
    }

    // ─────────────────────────────────────────────
    // 11. AUDIT LOGS
    // ─────────────────────────────────────────────
    const auditLogsData = [
      { userId: adminUser._id, action: "create", entity: "Employee", entityId: employees[0]._id, details: "Created employee EMP001", ip: "192.168.1.10" },
      { userId: adminUser._id, action: "update", entity: "Salary", entityId: employees[0]._id, details: "Updated salary for EMP001", ip: "192.168.1.10" },
      { userId: hrUser._id, action: "approve", entity: "Leave", entityId: employees[0]._id, details: "Approved sick leave for John Doe", ip: "192.168.1.20" },
      { userId: hrUser._id, action: "create", entity: "Announcement", details: "Posted company holiday announcement", ip: "192.168.1.20" },
      { userId: employeeUsers[0]._id, action: "login", entity: "User", details: "User logged in successfully", ip: "192.168.1.30" },
      { userId: employeeUsers[1]._id, action: "login", entity: "User", details: "User logged in successfully", ip: "192.168.1.40" },
      { userId: adminUser._id, action: "delete", entity: "Document", details: "Deleted outdated document", ip: "192.168.1.10" },
      { userId: hrUser._id, action: "update", entity: "Department", details: "Updated Marketing department description", ip: "192.168.1.20" },
    ];

    for (const a of auditLogsData) {
      await new AuditLog(a).save();
    }
    console.log("Audit logs created");

    // ─────────────────────────────────────────────
    // 12. NOTIFICATIONS
    // ─────────────────────────────────────────────
    const notificationsData = [
      { userId: employeeUsers[0]._id, message: "Your leave request has been approved.", type: "leave", isRead: true },
      { userId: employeeUsers[1]._id, message: "New company announcement: Team Building Event.", type: "announcement", isRead: false },
      { userId: employeeUsers[2]._id, message: "Your salary has been credited for this month.", type: "salary", isRead: true },
      { userId: employeeUsers[3]._id, message: "Your attendance was marked as half-day yesterday.", type: "attendance", isRead: false },
      { userId: employeeUsers[4]._id, message: "Your leave request has been rejected.", type: "leave", isRead: false },
      { userId: employeeUsers[5]._id, message: "Reminder: Submit your goal reviews.", type: "general", isRead: false },
      { userId: adminUser._id, message: "New employee registration: EMP005.", type: "general", isRead: true },
      { userId: hrUser._id, message: "3 pending leave requests require your attention.", type: "general", isRead: false },
    ];

    for (const n of notificationsData) {
      await new Notification(n).save();
    }
    console.log("Notifications created");

    // ─────────────────────────────────────────────
    // 13. PAYSLIPS
    // ─────────────────────────────────────────────
    for (const emp of employees) {
      const salary = await Salary.findOne({ employeeId: emp._id, status: "active" });
      if (!salary) continue;

      // Generate payslips for the last 3 months
      for (let m = 5; m <= 7; m++) {
        let existing = await Payslip.findOne({ employeeId: emp._id, month: m, year: 2025 });
        if (!existing) {
          const workingDays = 22;
          const daysPresent = Math.floor(Math.random() * 3) + 20;
          await new Payslip({
            employeeId: emp._id,
            salaryId: salary._id,
            month: m,
            year: 2025,
            baseSalary: salary.baseSalary,
            allowances: salary.allowances,
            deductions: salary.deductions,
            netSalary: salary.netSalary,
            workingDays,
            daysPresent,
            status: "paid",
          }).save();
          console.log(`Payslip created for ${emp.employeeId} - ${m}/2025`);
        }
      }
      // Current month payslip (generated, not yet paid)
      let currentPayslip = await Payslip.findOne({ employeeId: emp._id, month: 8, year: 2025 });
      if (!currentPayslip) {
        await new Payslip({
          employeeId: emp._id,
          salaryId: salary._id,
          month: 8,
          year: 2025,
          baseSalary: salary.baseSalary,
          allowances: salary.allowances,
          deductions: salary.deductions,
          netSalary: salary.netSalary,
          workingDays: 22,
          daysPresent: 18,
          status: "generated",
        }).save();
        console.log(`Payslip created for ${emp.employeeId} - 8/2025 (generated)`);
      }
    }

    // ─────────────────────────────────────────────
    // DONE
    // ─────────────────────────────────────────────
    console.log("\n===========================================");
    console.log("  SEED COMPLETE - All sample data created!");
    console.log("===========================================");
    console.log("\nLogin Credentials (all passwords: password123):");
    console.log("  Admin:  admin@gmail.com");
    console.log("  HR:     hr@gmail.com");
    console.log("  Employee: john@gmail.com");
    console.log("  Employee: jane@gmail.com");
    console.log("  Employee: mike@gmail.com");
    console.log("  Employee: sarah@gmail.com");
    console.log("  Employee: tom@gmail.com");
    console.log("  Employee: emily@gmail.com");
    console.log("===========================================\n");

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
};

seedAll();
