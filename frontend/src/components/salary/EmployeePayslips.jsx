import { useEffect, useState } from "react";
import axios from "axios";

const EmployeePayslips = () => {
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayslips = async () => {
      try {
        const empRes = await axios.get("/api/employee/summary", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (empRes.data.success) {
          const empId = empRes.data.employee._id;
          const response = await axios.get(`/api/payslip/employee/${empId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
          if (response.data.success) setPayslips(response.data.payslips);
        }
      } catch {}
      setLoading(false);
    };
    fetchPayslips();
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Payslips</h2>
      {payslips.length === 0 ? (
        <p className="text-gray-500">No payslips found.</p>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">S/No</th>
                <th className="p-3">Month</th>
                <th className="p-3">Year</th>
                <th className="p-3">Net Salary</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {payslips.map((p, i) => (
                <tr key={p._id} className="border-t">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3 capitalize">{p.month}</td>
                  <td className="p-3">{p.year}</td>
                  <td className="p-3 font-semibold">${p.netSalary?.toLocaleString()}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-sm ${p.status === "paid" ? "text-green-600 bg-green-50" : "text-yellow-600 bg-yellow-50"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3">{new Date(p.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeePayslips;
