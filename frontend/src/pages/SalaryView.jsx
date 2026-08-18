import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const SalaryView = () => {
  const { user } = useAuth();
  const [salary, setSalary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSalary = async () => {
      try {
        const empRes = await axios.get("/api/employee/summary", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (empRes.data.success) {
          const empId = empRes.data.employee._id;
          const salaryRes = await axios.get(`/api/salary/employee/${empId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
          if (salaryRes.data.success) {
            setSalary(salaryRes.data.salary);
          }
        }
      } catch {}
      setLoading(false);
    };
    fetchSalary();
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6">My Salary</h2>
      {!salary ? (
        <p className="text-gray-500">No salary record found.</p>
      ) : (
        <div className="bg-white p-6 rounded shadow">
          <div className="space-y-4">
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Base Salary</span>
              <span>${salary.baseSalary.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Allowances</span>
              <span className="text-green-600">+${salary.allowances.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="font-semibold">Deductions</span>
              <span className="text-red-600">-${salary.deductions.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-b pb-2 text-lg">
              <span className="font-bold">Net Salary</span>
              <span className="font-bold text-teal-600">${salary.netSalary.toLocaleString()}</span>
            </div>
            <div className="flex justify-between pt-2">
              <span className="text-gray-500">Effective Date</span>
              <span>{new Date(salary.effectiveDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalaryView;
