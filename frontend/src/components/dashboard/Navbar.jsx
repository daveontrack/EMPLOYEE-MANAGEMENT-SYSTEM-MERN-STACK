import { useAuth } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import NotificationBell from "./NotificationBell";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex items-center text-white justify-between h-12 bg-teal-600 px-5">
      <p>Welcome {user.name} ({user.role})</p>
      <div className="flex items-center space-x-4">
        <NotificationBell />
        <button
          onClick={handleLogout}
          className="px-4 py-1 bg-teal-700 hover:bg-teal-800"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
