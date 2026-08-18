import { useEffect, useState } from "react";
import SummaryCard from "./SummaryCard";
import axios from "axios";
import { FaBuilding, FaMoneyBillWave, FaUsers, FaCalendarAlt, FaClock, FaExclamationTriangle } from "react-icons/fa";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler } from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Filler);

function AdminSummary() {
  const [summary, setSummary] = useState({
    totalEmployees: 0, activeEmployees: 0, totalDepartments: 0,
    totalSalary: 0, presentToday: 0, absentToday: 0, pendingLeaves: 0,
  });

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get("/api/employee/summary", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (response.data.success) {
          setSummary(response.data);
        }
      } catch {}
    };
    fetchSummary();
  }, []);

  const attendanceData = {
    labels: ["Present", "Absent"],
    datasets: [{
      data: [summary.presentToday, summary.absentToday],
      backgroundColor: ["#14b8a6", "#ef4444"],
      borderWidth: 0,
    }],
  };

  const salaryData = {
    labels: ["Total Payroll"],
    datasets: [{
      label: "Monthly Payroll",
      data: [summary.totalSalary],
      backgroundColor: ["#14b8a6"],
    }],
  };

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold">Dashboard Overview</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <SummaryCard icon={<FaUsers />} text="Total Employees" number={summary.totalEmployees} color="bg-teal-600" />
        <SummaryCard icon={<FaBuilding />} text="Departments" number={summary.totalDepartments} color="bg-yellow-600" />
        <SummaryCard icon={<FaMoneyBillWave />} text="Monthly Payroll" number={`$${summary.totalSalary.toLocaleString()}`} color="bg-red-600" />
        <SummaryCard icon={<FaClock />} text="Present Today" number={summary.presentToday} color="bg-blue-600" />
        <SummaryCard icon={<FaCalendarAlt />} text="Absent Today" number={summary.absentToday} color="bg-orange-500" />
        <SummaryCard icon={<FaExclamationTriangle />} text="Pending Leaves" number={summary.pendingLeaves} color="bg-purple-600" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-bold text-lg mb-4">Attendance Overview</h4>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={attendanceData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: "bottom" } } }} />
          </div>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h4 className="font-bold text-lg mb-4">Payroll Summary</h4>
          <div className="h-64 flex items-center justify-center">
            <Bar data={salaryData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSummary;
