import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const loggedIn = localStorage.getItem("loggedIn");

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="flex">
      
      {/* Sidebar */}
      <div className="w-64 h-screen bg-green-900 text-white fixed left-0 top-0 shadow-lg">
        
        {/* Logo */}
        <div className="p-5 text-2xl font-bold  border-b border-green-700">
          BTBS🚎
        </div>

        {/* Menu Links */}
        <div className="flex flex-col p-4 space-y-4">
          {loggedIn ? (
            <>
              <Link
                to="/passengers"
                className="hover:bg-green-700 p-3 rounded transition"
              >
                Passengers
              </Link>

              <Link
                to="/routes"
                className="hover:bg-green-700 p-3 rounded transition"
              >
                Routes
              </Link>

              <Link
                to="/tickets"
                className="hover:bg-green-700 p-3 rounded transition"
              >
                Tickets
              </Link>

              <Link
                to="/reports"
                className="hover:bg-green-700 p-3 rounded transition"
              >
                Reports
              </Link>

              <button
                onClick={handleLogout}
                className="bg-slate-600 hover:bg-slate-500 p-3 rounded mt-4"
              >
                Logout
              </button>
            </>
          ) : (
            <>
  <Link
    to="/login"
    className="hover:bg-green-700 p-3 rounded transition"
  >
    Login
  </Link>

  <Link
    to="/register"
    className="hover:bg-green-700 p-3 rounded transition"
  >
    Register
  </Link>
</>
            
            
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;