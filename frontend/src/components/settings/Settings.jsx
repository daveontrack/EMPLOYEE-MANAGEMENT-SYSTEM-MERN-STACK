import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const Settings = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState("password");
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [profile, setProfile] = useState({ name: user?.name || "", email: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError("New passwords do not match");
      return;
    }
    if (passwords.newPassword.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }
    setLoading(true);
    try {
      const response = await axios.put("/api/auth/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      }, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
      if (response.data.success) {
        setSuccess("Password updated successfully");
        setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
      }
    } catch (err) {
      setError(err.response?.data?.error || "Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      const response = await axios.put("/api/auth/update-profile", {
        name: profile.name,
        email: profile.email,
      }, { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
      if (response.data.success) {
        setSuccess("Profile updated successfully");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>
      <div className="flex space-x-4 mb-6">
        <button onClick={() => setTab("password")} className={`px-4 py-2 rounded ${tab === "password" ? "bg-teal-600 text-white" : "bg-gray-200"}`}>
          Change Password
        </button>
        <button onClick={() => setTab("profile")} className={`px-4 py-2 rounded ${tab === "profile" ? "bg-teal-600 text-white" : "bg-gray-200"}`}>
          Profile Settings
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-500 mb-4">{success}</p>}

      {tab === "password" && (
        <form onSubmit={handlePasswordChange} className="bg-white p-6 rounded shadow">
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Current Password</label>
            <input type="password" className="w-full px-3 py-2 border rounded" value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">New Password</label>
            <input type="password" className="w-full px-3 py-2 border rounded" value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Confirm New Password</label>
            <input type="password" className="w-full px-3 py-2 border rounded" value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} required />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 disabled:opacity-50">
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      )}

      {tab === "profile" && (
        <form onSubmit={handleProfileUpdate} className="bg-white p-6 rounded shadow">
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Name</label>
            <input type="text" className="w-full px-3 py-2 border rounded" value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })} required />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email</label>
            <input type="email" className="w-full px-3 py-2 border rounded" value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              placeholder={user?.email || ""} />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 disabled:opacity-50">
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      )}
    </div>
  );
};

export default Settings;
