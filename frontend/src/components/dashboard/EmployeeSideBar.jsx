import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt, FaCalendarAlt, FaMoneyBillWave, FaCogs,
  FaUser, FaClipboardCheck, FaBullhorn, FaFileAlt, FaStar,
} from "react-icons/fa";

const EmployeeSideBar = () => {
  const linkClass = ({ isActive }) =>
    `${isActive ? "bg-teal-500" : ""} flex items-center space-x-4 block py-2.5 px-4 rounded`;

  return (
    <div className="bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 space-y-6 w-64 overflow-y-auto">
      <div className="bg-teal-600 h-12 flex items-center justify-center">
        <h3 className="font-Pacific text-2xl">Employee MS</h3>
      </div>
      <div className="px-4">
        <NavLink to="/employee-dashboard" className={linkClass} end><FaTachometerAlt /><span>Dashboard</span></NavLink>
        <NavLink to="/employee-dashboard/profile" className={linkClass}><FaUser /><span>Profile</span></NavLink>
        <NavLink to="/employee-dashboard/attendance" className={linkClass}><FaClipboardCheck /><span>Attendance</span></NavLink>
        <NavLink to="/employee-dashboard/leaves" className={linkClass}><FaCalendarAlt /><span>Leaves</span></NavLink>
        <NavLink to="/employee-dashboard/apply-leave" className={linkClass}><FaCalendarAlt /><span>Apply Leave</span></NavLink>
        <NavLink to="/employee-dashboard/salary" className={linkClass}><FaMoneyBillWave /><span>Salary</span></NavLink>
        <NavLink to="/employee-dashboard/payslips" className={linkClass}><FaMoneyBillWave /><span>Payslips</span></NavLink>
        <NavLink to="/employee-dashboard/announcements" className={linkClass}><FaBullhorn /><span>Announcements</span></NavLink>
        <NavLink to="/employee-dashboard/documents" className={linkClass}><FaFileAlt /><span>Documents</span></NavLink>
        <NavLink to="/employee-dashboard/goals" className={linkClass}><FaStar /><span>Goals</span></NavLink>
        <NavLink to="/employee-dashboard/settings" className={linkClass}><FaCogs /><span>Settings</span></NavLink>
      </div>
    </div>
  );
};

export default EmployeeSideBar;
