import { useEffect, useState } from "react";
import axios from "axios";

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", message: "", targetAudience: "all" });
  const [error, setError] = useState(null);

  useEffect(() => { fetchAnnouncements(); }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get("/api/announcement", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) setAnnouncements(response.data.announcements);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post("/api/announcement", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setShowForm(false);
      setForm({ title: "", message: "", targetAudience: "all" });
      fetchAnnouncements();
    } catch (err) {
      setError(err.response?.data?.error || "Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    try {
      await axios.delete(`/api/announcement/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchAnnouncements();
    } catch {}
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Announcements</h2>
        <button onClick={() => setShowForm(!showForm)} className="px-4 py-1 bg-teal-600 text-white rounded">
          {showForm ? "Cancel" : "New Announcement"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6">
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Title</label>
            <input type="text" className="w-full px-3 py-2 border rounded" value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Message</label>
            <textarea className="w-full px-3 py-2 border rounded" rows={4} value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Target Audience</label>
            <select className="w-full px-3 py-2 border rounded" value={form.targetAudience}
              onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}>
              <option value="all">All</option>
              <option value="admin">Admin Only</option>
              <option value="employee">Employees Only</option>
            </select>
          </div>
          <button type="submit" className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">Publish</button>
        </form>
      )}

      <div className="space-y-4">
        {announcements.length === 0 ? (
          <p className="text-gray-500">No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <div key={a._id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{a.title}</h3>
                  <p className="text-gray-600 mt-2">{a.message}</p>
                  <div className="mt-2 text-sm text-gray-400">
                    <span>By {a.createdBy?.name || "Admin"} | </span>
                    <span>{new Date(a.createdAt).toLocaleDateString()} | </span>
                    <span className="capitalize">Target: {a.targetAudience}</span>
                  </div>
                </div>
                <button onClick={() => handleDelete(a._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminAnnouncements;
