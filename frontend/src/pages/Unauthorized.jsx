import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-md shadow-md text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">403</h1>
        <p className="text-xl text-gray-700 mb-2">Unauthorized Access</p>
        <p className="text-gray-500 mb-6">
          You do not have permission to view this page.
        </p>
        <Link
          to="/login"
          className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
