import { useEffect, useState } from "react";
import api from "../../utils/api";

const EmployeeAttendance = () => {
  const [todayStatus, setTodayStatus] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await api.get("/attendance");
      if (response.data.success) {
        setHistory(response.data.attendance);
        const today = new Date().toDateString();
        const todayRecord = response.data.attendance.find(
          (a) => new Date(a.date).toDateString() === today
        );
        setTodayStatus(todayRecord);
      }
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    setActionLoading(true);
    try {
      await api.post("/attendance/check-in");
      fetchAttendance();
    } catch (error) {
      alert(error.response?.data?.error || "Check-in failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    try {
      await api.post("/attendance/check-out");
      fetchAttendance();
    } catch (error) {
      alert(error.response?.data?.error || "Check-out failed");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-6">My Attendance</h3>

      <div className="bg-white p-6 rounded-md shadow mb-6">
        <h4 className="text-lg font-semibold mb-4">Today</h4>
        <div className="flex items-center space-x-4">
          {todayStatus ? (
            <div className="space-y-2">
              <p>
                <span className="font-medium">Status:</span>{" "}
                <span className="text-green-600 font-bold">Checked In</span>
              </p>
              <p>
                <span className="font-medium">Check In:</span>{" "}
                {new Date(todayStatus.checkIn).toLocaleTimeString()}
              </p>
              {todayStatus.checkOut && (
                <p>
                  <span className="font-medium">Check Out:</span>{" "}
                  {new Date(todayStatus.checkOut).toLocaleTimeString()}
                </p>
              )}
            </div>
          ) : (
            <p className="text-gray-500">Not checked in yet</p>
          )}
          <div className="flex space-x-3 ml-auto">
            <button
              onClick={handleCheckIn}
              disabled={actionLoading || !!todayStatus}
              className={`px-6 py-2 rounded font-bold text-white ${
                todayStatus
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {actionLoading ? "Processing..." : "Check In"}
            </button>
            <button
              onClick={handleCheckOut}
              disabled={actionLoading || !todayStatus || todayStatus?.checkOut}
              className={`px-6 py-2 rounded font-bold text-white ${
                !todayStatus || todayStatus?.checkOut
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              {actionLoading ? "Processing..." : "Check Out"}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h4 className="text-lg font-semibold mb-4">History</h4>
        {loading ? (
          <div>Loading...</div>
        ) : history.length === 0 ? (
          <p className="text-gray-500">No attendance records found.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2 text-left">Date</th>
                <th className="border p-2 text-left">Check In</th>
                <th className="border p-2 text-left">Check Out</th>
                <th className="border p-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record._id}>
                  <td className="border p-2">
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td className="border p-2">
                    {record.checkIn
                      ? new Date(record.checkIn).toLocaleTimeString()
                      : "-"}
                  </td>
                  <td className="border p-2">
                    {record.checkOut
                      ? new Date(record.checkOut).toLocaleTimeString()
                      : "-"}
                  </td>
                  <td className="border p-2">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        record.status === "present"
                          ? "bg-green-500"
                          : record.status === "half-day"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default EmployeeAttendance;
