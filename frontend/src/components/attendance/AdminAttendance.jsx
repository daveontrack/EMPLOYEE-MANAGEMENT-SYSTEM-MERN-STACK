import { useEffect, useState } from "react";
import api from "../../utils/api";
import DataTable from "react-data-table-component";

const Attendance = () => {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterDate, setFilterDate] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, [filterDate]);

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const params = filterDate ? { date: filterDate } : {};
      const response = await api.get("/attendance", { params });
      if (response.data.success) {
        setAttendance(response.data.attendance);
      }
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      name: "S/No",
      selector: (row, index) => index + 1,
      width: "60px",
    },
    {
      name: "Employee",
      selector: (row) => row.employeeId?.userId?.name || "N/A",
      sortable: true,
    },
    {
      name: "Date",
      selector: (row) => new Date(row.date).toLocaleDateString(),
      sortable: true,
    },
    {
      name: "Check In",
      selector: (row) =>
        row.checkIn ? new Date(row.checkIn).toLocaleTimeString() : "-",
    },
    {
      name: "Check Out",
      selector: (row) =>
        row.checkOut ? new Date(row.checkOut).toLocaleTimeString() : "-",
    },
    {
      name: "Status",
      selector: (row) => (
        <span
          className={`px-2 py-1 rounded text-white text-sm ${
            row.status === "present"
              ? "bg-green-500"
              : row.status === "half-day"
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-6">Attendance</h3>
      <div className="mb-4">
        <label className="mr-2 font-medium">Filter by Date:</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="px-3 py-1 border rounded"
        />
        {filterDate && (
          <button
            onClick={() => setFilterDate("")}
            className="ml-2 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
          >
            Clear
          </button>
        )}
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <DataTable columns={columns} data={attendance} pagination />
      )}
    </div>
  );
};

export default Attendance;
