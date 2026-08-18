import { NavLink } from "react-router-dom";
import {
  FaBuilding, FaCalendarAlt, FaCogs, FaMoneyBillWave,
  FaTachometerAlt, FaUsers, FaClipboardCheck, FaBullhorn,
  FaFileAlt, FaStar, FaScroll,
} from "react-icons/fa";

const AdminSideBar = () => {
  const linkClass = ({ isActive }) =>
    `${isActive ? "bg-teal-500" : ""} flex items-center space-x-4 block py-2.5 px-4 rounded`;

  return (
    <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 space-y-6 w-64 overflow-y-auto">
      <div className="bg-teal-600 h-12 flex items-center justify-center">
        <h3 className="font-Pacific text-2xl">Employee MS</h3>
      </div>
      <div className="px-4">
        <NavLink to="/admin-dashboard" className={linkClass} end><FaTachometerAlt /><span>Dashboard</span></NavLink>
        <NavLink to="/admin-dashboard/employees" className={linkClass}><FaUsers /><span>Employees</span></NavLink>
        <NavLink to="/admin-dashboard/departments" className={linkClass}><FaBuilding /><span>Departments</span></NavLink>
        <NavLink to="/admin-dashboard/leaves" className={linkClass}><FaCalendarAlt /><span>Leaves</span></NavLink>
        <NavLink to="/admin-dashboard/attendance" className={linkClass}><FaClipboardCheck /><span>Attendance</span></NavLink>
        <NavLink to="/admin-dashboard/salary" className={linkClass}><FaMoneyBillWave /><span>Salary</span></NavLink>
        <NavLink to="/admin-dashboard/payslips" className={linkClass}><FaMoneyBillWave /><span>Payslips</span></NavLink>
        <NavLink to="/admin-dashboard/announcements" className={linkClass}><FaBullhorn /><span>Announcements</span></NavLink>
        <NavLink to="/admin-dashboard/documents" className={linkClass}><FaFileAlt /><span>Documents</span></NavLink>
        <NavLink to="/admin-dashboard/goals" className={linkClass}><FaStar /><span>Goals/KPIs</span></NavLink>
        <NavLink to="/admin-dashboard/audit-logs" className={linkClass}><FaScroll /><span>Audit Logs</span></NavLink>
        <NavLink to="/admin-dashboard/settings" className={linkClass}><FaCogs /><span>Settings</span></NavLink>
      </div>
    </div>
  );
};

export default AdminSideBar;
