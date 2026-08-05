import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="navbar bg-base-200 shadow-sm px-4">
      <div className="flex-1">
        <Link to="/" className="text-lg font-bold">
          🎫 AI Ticket Assistant
        </Link>
      </div>
      <div className="flex-none gap-2">
        {token ? (
          <>
            {user?.role === "admin" && (
              <Link to="/admin" className="btn btn-sm btn-ghost">
                Admin
              </Link>
            )}
            <span className="text-sm opacity-70 hidden sm:inline">
              {user?.email}
            </span>
            <button onClick={handleLogout} className="btn btn-sm btn-outline">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-sm btn-ghost">
              Login
            </Link>
            <Link to="/signup" className="btn btn-sm btn-primary">
              Signup
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
