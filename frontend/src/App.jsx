import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboardLayout from "./pages/EmployeeDashboard";
import Unauthorized from "./pages/Unauthorized";
import ForgotPassword from "./pages/ForgotPassword";
import PrivateRoutes from "./utils/PrivateRoutes";
import RoleBaseRoutes from "./utils/RoleBaseRoutes";

import AdminSummary from "./components/dashboard/AdminSummary";
import DepartmentList from "./components/department/DepartmentList";
import AddDepartment from "./components/department/AddDepartment";
import EditDepartment from "./components/department/EditDepartment";
import List from "./components/employee/List";
import Add from "./components/employee/Add";
import View from "./components/employee/View";
import Edit from "./components/employee/Edit";
import AdminLeaveList from "./components/leave/AdminLeaveList";
import AdminAttendance from "./components/attendance/AdminAttendance";
import AdminSalary from "./components/salary/AdminSalaryList";
import AdminPayslips from "./components/salary/AdminPayslips";
import AdminAuditLogs from "./components/auditLog/AdminAuditLogs";
import AdminAnnouncements from "./components/announcement/AdminAnnouncements";
import AdminDocuments from "./components/document/AdminDocuments";
import AdminGoals from "./components/goal/AdminGoals";
import Settings from "./components/settings/Settings";

import EmployeeProfile from "./pages/EmployeeProfile";
import EmployeeAttendance from "./components/attendance/EmployeeAttendance";
import EmployeeLeaveList from "./components/leave/EmployeeLeaveList";
import ApplyLeave from "./components/leave/ApplyLeave";
import EmployeePayslips from "./components/salary/EmployeePayslips";
import EmployeeAnnouncements from "./components/announcement/EmployeeAnnouncements";
import EmployeeDocuments from "./components/document/EmployeeDocuments";
import EmployeeGoals from "./components/goal/EmployeeGoals";
import SalaryView from "./pages/SalaryView";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin-dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["admin", "hr"]}>
                <AdminDashboard />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<AdminSummary />} />
          <Route path="departments" element={<DepartmentList />} />
          <Route path="add-department" element={<AddDepartment />} />
          <Route path="department/:id" element={<EditDepartment />} />
          <Route path="employees" element={<List />} />
          <Route path="employees/:id" element={<View />} />
          <Route path="employees/edit/:id" element={<Edit />} />
          <Route path="add-employee" element={<Add />} />
          <Route path="leaves" element={<AdminLeaveList />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="salary" element={<AdminSalary />} />
          <Route path="payslips" element={<AdminPayslips />} />
          <Route path="announcements" element={<AdminAnnouncements />} />
          <Route path="documents" element={<AdminDocuments />} />
          <Route path="goals" element={<AdminGoals />} />
          <Route path="audit-logs" element={<AdminAuditLogs />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Employee Routes */}
        <Route
          path="/employee-dashboard"
          element={
            <PrivateRoutes>
              <RoleBaseRoutes requiredRole={["employee"]}>
                <EmployeeDashboardLayout />
              </RoleBaseRoutes>
            </PrivateRoutes>
          }
        >
          <Route index element={<EmployeeProfile />} />
          <Route path="profile" element={<EmployeeProfile />} />
          <Route path="attendance" element={<EmployeeAttendance />} />
          <Route path="leaves" element={<EmployeeLeaveList />} />
          <Route path="apply-leave" element={<ApplyLeave />} />
          <Route path="salary" element={<SalaryView />} />
          <Route path="payslips" element={<EmployeePayslips />} />
          <Route path="announcements" element={<EmployeeAnnouncements />} />
          <Route path="documents" element={<EmployeeDocuments />} />
          <Route path="goals" element={<EmployeeGoals />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
