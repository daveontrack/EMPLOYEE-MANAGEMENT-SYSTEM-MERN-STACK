import { useEffect, useState } from "react";
import axios from "axios";

const EmployeeGoals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const empRes = await axios.get("/api/employee/summary", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (empRes.data.success) {
          const empId = empRes.data.employee._id;
          const response = await axios.get(`/api/goal/employee/${empId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
          });
          if (response.data.success) setGoals(response.data.goals);
        }
      } catch {}
      setLoading(false);
    };
    fetchGoals();
  }, []);

  const statusColors = {
    "not-started": "text-gray-500 bg-gray-50",
    "in-progress": "text-yellow-600 bg-yellow-50",
    "completed": "text-green-600 bg-green-50",
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">My Goals</h2>
      {goals.length === 0 ? (
        <p className="text-gray-500">No goals assigned yet.</p>
      ) : (
        <div className="space-y-4">
          {goals.map((g) => (
            <div key={g._id} className="bg-white p-6 rounded shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{g.title}</h3>
                  {g.description && <p className="text-gray-600 mt-2">{g.description}</p>}
                  <div className="mt-3 flex space-x-4 text-sm text-gray-500">
                    {g.targetDate && <span>Target: {new Date(g.targetDate).toLocaleDateString()}</span>}
                    {g.rating && <span>Rating: {g.rating}/5</span>}
                    {g.reviewComments && <span>Review: {g.reviewComments}</span>}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded text-sm ${statusColors[g.status] || ""}`}>
                  {g.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeGoals;
