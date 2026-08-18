import { useEffect, useState } from "react";
import api from "../../utils/api";
import DataTable from "react-data-table-component";

const AdminLeave = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const response = await api.get("/leave");
      if (response.data.success) {
        setLeaves(response.data.leaves);
      }
    } catch (error) {
      console.error("Failed to fetch leaves:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const response = await api.put(`/leave/${id}/status`, { status });
      if (response.data.success) {
        fetchLeaves();
      }
    } catch (error) {
      alert(error.response?.data?.error || "Failed to update leave");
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
      name: "Department",
      selector: (row) => row.employeeId?.department?.dep_name || "N/A",
    },
    {
      name: "Leave Type",
      selector: (row) => row.leaveType,
      sortable: true,
    },
    {
      name: "From",
      selector: (row) => new Date(row.startDate).toLocaleDateString(),
    },
    {
      name: "To",
      selector: (row) => new Date(row.endDate).toLocaleDateString(),
    },
    {
      name: "Reason",
      selector: (row) => row.reason,
      wrap: true,
    },
    {
      name: "Status",
      selector: (row) => (
        <span
          className={`px-2 py-1 rounded text-white text-sm ${
            row.status === "approved"
              ? "bg-green-500"
              : row.status === "rejected"
              ? "bg-red-500"
              : "bg-yellow-500"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      name: "Action",
      selector: (row) => (
        <div className="flex space-x-2">
          {row.status === "pending" && (
            <>
              <button
                onClick={() => handleStatusUpdate(row._id, "approved")}
                className="px-3 py-1 bg-green-500 text-white text-sm rounded"
              >
                Approve
              </button>
              <button
                onClick={() => handleStatusUpdate(row._id, "rejected")}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded"
              >
                Reject
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-6">Manage Leaves</h3>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <DataTable columns={columns} data={leaves} pagination />
      )}
    </div>
  );
};

export default AdminLeave;
