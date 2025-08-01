import React from "react";
import { useNavigate } from "react-router-dom";

const OwnerDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    navigate("/login"); // Redirect to login page
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top navbar with Logout button */}
      <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold">Owner Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Main content area */}
      <div className="flex justify-center items-center h-[80vh]">
        <p className="text-lg text-gray-700">
          Welcome to the Owner Dashboard.
        </p>
      </div>
    </div>
  );
};

export default OwnerDashboard;
