import { useEffect, useState } from "react";
import axios from "axios";

const EmployeeAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await axios.get("/api/announcement", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (response.data.success) setAnnouncements(response.data.announcements);
      } catch {}
    };
    fetchAnnouncements();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Announcements</h2>
      {announcements.length === 0 ? (
        <p className="text-gray-500">No announcements.</p>
      ) : (
        <div className="space-y-4">
          {announcements.map((a) => (
            <div key={a._id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold text-lg">{a.title}</h3>
              <p className="text-gray-600 mt-2">{a.message}</p>
              <p className="text-sm text-gray-400 mt-2">
                {new Date(a.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeAnnouncements;
