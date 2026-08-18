import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const EmployeeDocuments = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [employeeId, setEmployeeId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empRes = await axios.get("/api/employee/summary", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (empRes.data.success) {
          const empId = empRes.data.employee._id;
          setEmployeeId(empId);
          const docRes = await axios.get(`/api/document?employeeId=${empId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
          if (docRes.data.success) setDocuments(docRes.data.documents);
        }
      } catch {}
    };
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Documents</h2>
      {documents.length === 0 ? (
        <p className="text-gray-500">No documents uploaded yet.</p>
      ) : (
        <div className="bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">S/No</th>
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
                  <td className="p-3">{doc.fileName}</td>
                  <td className="p-3 capitalize">{doc.documentType}</td>
                  <td className="p-3">{doc.description || "-"}</td>
                  <td className="p-3">{new Date(doc.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="text-teal-600 hover:underline">View</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeDocuments;
