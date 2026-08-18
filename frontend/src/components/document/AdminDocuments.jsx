import { useEffect, useState } from "react";
import axios from "axios";

const AdminDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ employeeId: "", documentType: "other", description: "" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDocuments();
    fetchEmployees();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await axios.get("/api/document", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) setDocuments(response.data.documents);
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
    if (!file) { setError("Please select a file"); return; }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("employeeId", form.employeeId);
    formData.append("documentType", form.documentType);
    formData.append("description", form.description);
    try {
      await axios.post("/api/document/upload", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setShowForm(false);
      setForm({ employeeId: "", documentType: "other", description: "" });
      setFile(null);
      fetchDocuments();
    } catch (err) {
      setError(err.response?.data?.error || "Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this document?")) return;
    try {
      await axios.delete(`/api/document/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchDocuments();
    } catch {}
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Documents</h2>
        <button onClick={() => setShowForm(!showForm)} className="px-4 py-1 bg-teal-600 text-white rounded">
          {showForm ? "Cancel" : "Upload Document"}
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
              <label className="block text-gray-700 mb-1">Document Type</label>
              <select className="w-full px-3 py-2 border rounded" value={form.documentType}
                onChange={(e) => setForm({ ...form, documentType: e.target.value })}>
                <option value="id">ID</option>
                <option value="contract">Contract</option>
                <option value="certificate">Certificate</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-1">File</label>
              <input type="file" className="w-full px-3 py-2 border rounded"
                onChange={(e) => setFile(e.target.files[0])} required />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Description</label>
              <input type="text" className="w-full px-3 py-2 border rounded" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="mt-4 px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">Upload</button>
        </form>
      )}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">S/No</th>
              <th className="p-3">Employee</th>
              <th className="p-3">File Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Description</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc, i) => (
              <tr key={doc._id} className="border-t">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{doc.employeeId?.userId?.name || "N/A"}</td>
                <td className="p-3">{doc.fileName}</td>
                <td className="p-3 capitalize">{doc.documentType}</td>
                <td className="p-3">{doc.description || "-"}</td>
                <td className="p-3">{new Date(doc.createdAt).toLocaleDateString()}</td>
                <td className="p-3">
                  <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="text-teal-600 hover:underline mr-3">View</a>
                  <button onClick={() => handleDelete(doc._id)} className="text-red-500 hover:text-red-700">Delete</button>
                </td>
              </tr>
            ))}
            {documents.length === 0 && (
              <tr><td colSpan={7} className="p-4 text-center text-gray-500">No documents uploaded</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDocuments;
