import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";

function AdminDashboard() {

  const navigate = useNavigate();

  const [totalUsers, setTotalUsers] = useState(0);
  const [activeUsers, setActiveUsers] = useState(0);
  const [totalReports, setTotalReports] = useState(0);
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      navigate("/");
      return;
    }

    const fetchDashboard = async () => {
      try {
        const response = await axiosInstance.get("/admin/dashboard");
        console.log(response)
        setTotalUsers(response.data.totalUsers);
        setActiveUsers(response.data.activeUsers);
        setTotalReports(response.data.totalReports);

      } catch (error) {
        console.error(error);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="text-center p-5 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gray-200 p-5 mb-8">
        <div className="flex justify-center items-center gap-3">
          <span className="text-3xl">⚙️</span>

          <h1 className="text-4xl font-bold text-blue-500 m-0">
            Dashboard
          </h1>

          <span className="text-green-500 text-xl">●</span>
          <span className="text-orange-400 text-xl">●</span>
        </div>
      </div>

      {/* TOP CIRCLES */}
      <div className="flex justify-center gap-16 mt-16">

        {/* Total Users */}
        <div className="w-36 h-36 rounded-full border-[12px] border-blue-500 bg-white flex flex-col justify-center items-center shadow-xl">
          <h2 className="text-xl font-bold">{totalUsers}</h2>
          <p className="font-bold">Total Users</p>
        </div>

        {/* Active Users */}
        <div className="w-36 h-36 rounded-full border-[12px] border-green-500 bg-white flex flex-col justify-center items-center shadow-xl">
          <h2 className="text-xl font-bold">{activeUsers}</h2>
          <p className="font-bold">Active Users</p>
        </div>

        {/* Total Reports */}
        <div className="w-36 h-36 rounded-full border-[12px] border-orange-400 bg-white flex flex-col justify-center items-center shadow-xl">
          <h2 className="text-xl font-bold">{totalReports}</h2>
          <p className="font-bold">Total Reports</p>
        </div>

      </div>

      {/* CARDS */}
      <div className="flex justify-center gap-14 mt-20">

        {/* Manage Users */}
        <div className="w-64 bg-blue-50 p-6 rounded-lg shadow-md">
          <div className="text-2xl bg-blue-100 text-blue-500 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
            👥
          </div>

          <h3 className="font-bold text-lg">Manage All Users</h3>
          <hr className="border-gray-300 my-2" />

          <p className="text-gray-500 font-medium">
            View all users, manage and control accounts
          </p>

          <Link to="/admin/manageallusers">
            <button className="mt-4 px-4 py-2 rounded bg-blue-500 text-white font-bold hover:bg-blue-600">
              Manage All Users
            </button>
          </Link>
        </div>

        {/* Settings */}
        <div className="w-64 bg-green-50 p-6 rounded-lg shadow-md">
          <div className="text-2xl bg-green-100 text-green-500 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
            ⚙️
          </div>

          <h3 className="font-bold text-lg">Settings</h3>
          <hr className="border-gray-300 my-2" />

          <p className="text-gray-500 font-medium">
            Profile update and system settings
          </p>

          <Link to="/admin/setting">
            <button className="mt-4 px-4 py-2 rounded bg-green-500 text-white font-bold hover:bg-green-600">
              Profile Settings
            </button>
          </Link>
        </div>

        {/* Logout */}
        <div className="w-64 bg-orange-50 p-6 rounded-lg shadow-md">
          <div className="text-2xl bg-orange-100 text-orange-400 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
            ⏻
          </div>

          <h3 className="font-bold text-lg">Logout</h3>
          <hr className="border-gray-300 my-2" />

          <p className="text-gray-500 font-medium">
            Sign out from the admin panel
          </p>

          <button
            onClick={() => setShowLogout(true)}
            className="mt-5 px-5 py-2 rounded bg-orange-400 text-white font-bold hover:bg-orange-500"
          >
            Logout
          </button>
        </div>

      </div>

      {/* LOGOUT POPUP */}
      {showLogout && (
        <div className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center">
          <div className="bg-white p-8 rounded-xl text-center w-80">

            <div className="text-4xl">⚠️</div>

            <h2 className="text-xl font-bold mt-2">Confirm Logout?</h2>
            <p className="text-gray-600">Are you sure you want to logout?</p>

            <div className="mt-5 flex justify-center gap-4">
              <button
                onClick={() => setShowLogout(false)}
                className="px-4 py-2 rounded border border-gray-300 bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;