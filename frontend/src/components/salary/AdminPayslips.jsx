import { useEffect, useState } from "react";
import axios from "axios";

const AdminPayslips = () => {
  const [payslips, setPayslips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayslips();
  }, []);

  const fetchPayslips = async () => {
    try {
      const response = await axios.get("/api/payslip", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) setPayslips(response.data.payslips);
    } catch {}
    setLoading(false);
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await axios.put(`/api/payslip/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchPayslips();
    } catch {}
  };

  const statusColors = {
    pending: "text-yellow-600 bg-yellow-50",
    paid: "text-green-600 bg-green-50",
    cancelled: "text-red-600 bg-red-50",
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Payslips</h2>
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">S/No</th>
              <th className="p-3">Employee</th>
              <th className="p-3">Month</th>
              <th className="p-3">Year</th>
              <th className="p-3">Net Salary</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {payslips.map((p, i) => (
              <tr key={p._id} className="border-t">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{p.employeeId?.userId?.name || "N/A"}</td>
                <td className="p-3 capitalize">{p.month}</td>
                <td className="p-3">{p.year}</td>
                <td className="p-3">${p.netSalary?.toLocaleString()}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-sm ${statusColors[p.status] || ""}`}>
                    {p.status}
                  </span>
                </td>
                <td className="p-3 space-x-2">
                  {p.status === "pending" && (
                    <>
                      <button onClick={() => handleStatusUpdate(p._id, "paid")} className="text-green-600 hover:text-green-800 text-sm">Mark Paid</button>
                      <button onClick={() => handleStatusUpdate(p._id, "cancelled")} className="text-red-500 hover:text-red-700 text-sm">Cancel</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {payslips.length === 0 && (
              <tr><td colSpan={7} className="p-4 text-center text-gray-500">No payslips found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPayslips;
