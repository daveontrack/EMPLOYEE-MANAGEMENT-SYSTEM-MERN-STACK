import { useEffect, useState } from "react";
import api from "../../utils/api";

const EmployeeProfile = () => {
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await api.get("/employee/dashboard-summary");
        if (response.data.success) {
          setEmployee(response.data.employee);
        }
      } catch (error) {
        console.error("Failed to fetch employee data:", error);
      }
    };
    fetchEmployee();
  }, []);

  if (!employee) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow">
      <h2 className="text-2xl font-bold mb-8 text-center">My Profile</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex justify-center">
          {employee.userId?.profileImage ? (
            <img
              src={`/public/uploads/${employee.userId.profileImage}`}
              alt="Profile"
              className="rounded-full border w-48 h-48 object-cover"
            />
          ) : (
            <div className="w-48 h-48 rounded-full bg-gray-300 flex items-center justify-center text-4xl text-gray-600">
              {employee.userId?.name?.charAt(0) || "?"}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Name:</p>
            <p className="font-medium">{employee.userId?.name}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Email:</p>
            <p className="font-medium">{employee.userId?.email}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Employee ID:</p>
            <p className="font-medium">{employee.employeeId}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Department:</p>
            <p className="font-medium">{employee.department?.dep_name}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Designation:</p>
            <p className="font-medium">{employee.designation}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Salary:</p>
            <p className="font-medium">${employee.salary?.toLocaleString()}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Gender:</p>
            <p className="font-medium">{employee.gender || "N/A"}</p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Date of Birth:</p>
            <p className="font-medium">
              {employee.dob
                ? new Date(employee.dob).toLocaleDateString()
                : "N/A"}
            </p>
          </div>
          <div className="flex space-x-3">
            <p className="text-lg font-bold">Marital Status:</p>
            <p className="font-medium">{employee.maritalStatus || "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
