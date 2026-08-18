import { useEffect, useState } from "react";
import api from "../../utils/api";
import DataTable from "react-data-table-component";

const EmployeeLeaveList = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const response = await api.get("/leave/employee");
      if (response.data.success) {
        setLeaves(response.data.leaves);
      }
    } catch (error) {
      console.error("Failed to fetch leaves:", error);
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
  ];

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-6">My Leaves</h3>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <DataTable columns={columns} data={leaves} pagination />
      )}
    </div>
  );
};

export default EmployeeLeaveList;
