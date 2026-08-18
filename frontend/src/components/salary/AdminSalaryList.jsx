import { useEffect, useState } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";

const AdminSalaryList = () => {
  const [salaries, setSalaries] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ employeeId: "", baseSalary: "", allowances: "", deductions: "", effectiveDate: "" });
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await axios.get("/api/salary", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) {
        const data = response.data.salaries.map((s, i) => ({
          sno: i + 1,
          name: s.employeeId?.userId?.name || "N/A",
          baseSalary: `$${s.baseSalary.toLocaleString()}`,
          allowances: `$${s.allowances.toLocaleString()}`,
          deductions: `$${s.deductions.toLocaleString()}`,
          netSalary: `$${s.netSalary.toLocaleString()}`,
          effectiveDate: new Date(s.effectiveDate).toLocaleDateString(),
          status: s.status,
        }));
        setSalaries(data);
      }
    } catch {}
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("/api/employee", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) {
        setEmployees(response.data.employees);
      }
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await axios.post("/api/salary", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) {
        setShowForm(false);
        fetchSalaries();
        setForm({ employeeId: "", baseSalary: "", allowances: "", deductions: "", effectiveDate: "" });
      }
    } catch (err) {
      setError(err.response?.data?.error || "Server error");
    }
  };

  const columns = [
    { name: "S/No", selector: (row) => row.sno, width: "70px" },
    { name: "Employee", selector: (row) => row.name, sortable: true },
    { name: "Base Salary", selector: (row) => row.baseSalary },
    { name: "Allowances", selector: (row) => row.allowances },
    { name: "Deductions", selector: (row) => row.deductions },
    { name: "Net Salary", selector: (row) => row.netSalary, sortable: true },
    { name: "Effective Date", selector: (row) => row.effectiveDate },
    { name: "Status", selector: (row) => row.status, cell: (row) => (
      <span className={row.status === "active" ? "text-green-600" : "text-gray-400"}>{row.status}</span>
    )},
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Salary Management</h2>
        <button onClick={() => setShowForm(!showForm)} className="px-4 py-1 bg-teal-600 text-white rounded">
          {showForm ? "Cancel" : "Add Salary"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6">
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Employee</label>
              <select className="w-full px-3 py-2 border rounded" value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required>
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>{emp.userId?.name} ({emp.employeeId})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Base Salary</label>
              <input type="number" className="w-full px-3 py-2 border rounded" value={form.baseSalary}
                onChange={(e) => setForm({ ...form, baseSalary: e.target.value })} required />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Allowances</label>
              <input type="number" className="w-full px-3 py-2 border rounded" value={form.allowances}
                onChange={(e) => setForm({ ...form, allowances: e.target.value })} />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Deductions</label>
              <input type="number" className="w-full px-3 py-2 border rounded" value={form.deductions}
                onChange={(e) => setForm({ ...form, deductions: e.target.value })} />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Effective Date</label>
              <input type="date" className="w-full px-3 py-2 border rounded" value={form.effectiveDate}
                onChange={(e) => setForm({ ...form, effectiveDate: e.target.value })} required />
            </div>
          </div>
          <button type="submit" className="mt-4 px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">
            Save Salary
          </button>
        </form>
      )}

      <DataTable columns={columns} data={salaries} pagination />
    </div>
  );
};

export default AdminSalaryList;
