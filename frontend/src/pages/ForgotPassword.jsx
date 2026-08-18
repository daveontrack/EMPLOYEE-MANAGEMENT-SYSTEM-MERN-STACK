import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await axios.post("/api/auth/forgot-password", { email });
      if (response.data.success) {
        setResetToken(response.data.resetToken);
        setStep(2);
        setSuccess("Reset token generated. Use it below to reset your password.");
      }
    } catch (error) {
      setError(error.response?.data?.error || "Server error");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await axios.post("/api/auth/reset-password", {
        token: resetToken,
        newPassword,
      });
      if (response.data.success) {
        setSuccess("Password reset successfully! You can now login.");
        setStep(3);
      }
    } catch (error) {
      setError(error.response?.data?.error || "Server error");
    }
  };

  return (
    <div className="flex flex-col items-center h-screen justify-center bg-gradient-to-b from-teal-600 from-50% to-gray-100 to-50% space-y-6">
      <h2 className="font-Pacific text-3xl text-white">Employee Management System</h2>
      <div className="border shadow p-6 w-80 bg-white">
        <h2 className="text-2xl font-bold mb-4">Reset Password</h2>
        {error && <p className="mb-4 text-red-500 text-center">{error}</p>}
        {success && <p className="mb-4 text-green-500 text-center">{success}</p>}

        {step === 1 && (
          <form onSubmit={handleRequestReset}>
            <div className="mb-4">
              <label className="block text-gray-700">Email</label>
              <input
                type="email" className="w-full px-3 py-2 border"
                placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} required
              />
            </div>
            <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded">
              Get Reset Token
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword}>
            <div className="mb-4">
              <label className="block text-gray-700">Reset Token</label>
              <input
                type="text" className="w-full px-3 py-2 border text-xs"
                value={resetToken} readOnly
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700">New Password</label>
              <input
                type="password" className="w-full px-3 py-2 border"
                placeholder="Enter new password" onChange={(e) => setNewPassword(e.target.value)} required
              />
            </div>
            <button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded">
              Reset Password
            </button>
          </form>
        )}

        {step === 3 && (
          <Link to="/login" className="block text-center w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded">
            Go to Login
          </Link>
        )}

        <div className="text-center mt-4">
          <Link to="/login" className="text-teal-600 hover:underline text-sm">Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
