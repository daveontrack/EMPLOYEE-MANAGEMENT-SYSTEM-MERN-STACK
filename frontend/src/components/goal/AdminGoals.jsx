import { useEffect, useState } from "react";
import axios from "axios";

const AdminGoals = () => {
  const [goals, setGoals] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ employeeId: "", title: "", description: "", targetDate: "", rating: "", reviewComments: "" });
  const [error, setError] = useState(null);

  useEffect(() => { fetchGoals(); fetchEmployees(); }, []);

  const fetchGoals = async () => {
    try {
      const response = await axios.get("/api/goal", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) setGoals(response.data.goals);
    } catch {}
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("/api/employee", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) setEmployees(response.data.employees);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post("/api/goal", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setShowForm(false);
      setForm({ employeeId: "", title: "", description: "", targetDate: "", rating: "", reviewComments: "" });
      fetchGoals();
    } catch (err) {
      setError(err.response?.data?.error || "Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this goal?")) return;
    try {
      await axios.delete(`/api/goal/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchGoals();
    } catch {}
  };

  const statusColors = { "not-started": "text-gray-500", "in-progress": "text-yellow-600", "completed": "text-green-600" };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Goals & KPIs</h2>
        <button onClick={() => setShowForm(!showForm)} className="px-4 py-1 bg-teal-600 text-white rounded">
          {showForm ? "Cancel" : "Add Goal"}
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
                  <option key={emp._id} value={emp._id}>{emp.userId?.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Title</label>
              <input type="text" className="w-full px-3 py-2 border rounded" value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-700 mb-1">Description</label>
              <textarea className="w-full px-3 py-2 border rounded" rows={2} value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Target Date</label>
              <input type="date" className="w-full px-3 py-2 border rounded" value={form.targetDate}
                onChange={(e) => setForm({ ...form, targetDate: e.target.value })} />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Rating (1-5)</label>
              <input type="number" min="1" max="5" className="w-full px-3 py-2 border rounded" value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block text-gray-700 mb-1">Review Comments</label>
              <textarea className="w-full px-3 py-2 border rounded" rows={2} value={form.reviewComments}
                onChange={(e) => setForm({ ...form, reviewComments: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="mt-4 px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">Save Goal</button>
        </form>
      )}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">S/No</th>
              <th className="p-3">Employee</th>
              <th className="p-3">Title</th>
              <th className="p-3">Target Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Rating</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {goals.map((g, i) => (
              <tr key={g._id} className="border-t">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{g.employeeId?.userId?.name || "N/A"}</td>
                <td className="p-3">{g.title}</td>
                <td className="p-3">{g.targetDate ? new Date(g.targetDate).toLocaleDateString() : "-"}</td>
                <td className="p-3"><span className={statusColors[g.status] || ""}>{g.status}</span></td>
                <td className="p-3">{g.rating ? `${g.rating}/5` : "-"}</td>
                <td className="p-3">
                  <button onClick={() => handleDelete(g._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
                </td>
              </tr>
            ))}
            {goals.length === 0 && (
              <tr><td colSpan={7} className="p-4 text-center text-gray-500">No goals set</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminGoals;
