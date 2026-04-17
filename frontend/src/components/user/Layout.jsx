import { NavLink, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosInstance";
import {
  FaHome,
  FaPlus,
  FaFolder,
  FaChartBar,
  FaMoneyBill,
  FaChartLine,
  FaCog,
  FaUserCircle
} from "react-icons/fa";

function Layout() {
  const [open, setOpen] = useState(() => {
    const saved = localStorage.getItem("sidebar");
    if (saved === null) return false;
    return saved === "true";
  });

  const [image, setImage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosInstance.get("/user/profile");
        setImage(res.data.profilePic);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  const getImageSrc = () => {
    if (!image || image === "null" || image === "undefined") {
      return "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
    }
    return image;
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 p-2 rounded-lg transition ${
      isActive
        ? "bg-gradient-to-r from-blue-500 to-cyan-400 text-white"
        : "hover:bg-gray-700"
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-700 to-blue-400">

      <div className="flex w-full h-screen bg-white">

        {/* Sidebar */}
        {open && (
          <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-5 overflow-y-auto">

            <h2 className="text-xl font-bold mb-6">
              📊 Menu
            </h2>

            <div className="space-y-4">

              <NavLink to="/user" end className={linkClass}>
                <FaHome /> Dashboard
              </NavLink>

              <NavLink to="/user/addexpense" className={linkClass}>
                <FaPlus /> Add Expense
              </NavLink>

              <NavLink to="/user/category" className={linkClass}>
                <FaFolder /> Category
              </NavLink>

              <NavLink to="/user/viewexpense" className={linkClass}>
                <FaChartBar /> View Expense
              </NavLink>

              <NavLink to="/user/budget" className={linkClass}>
                <FaMoneyBill /> Budget
              </NavLink>

              <NavLink to="/user/report" className={linkClass}>
                <FaChartLine /> Report
              </NavLink>

              <NavLink to="/user/settings" className={linkClass}>
                <FaCog /> Settings
              </NavLink>

            </div>
          </div>
        )}

        {/* Main */}
        <div className="flex-1 bg-gray-100 overflow-y-auto">

          {/* Navbar */}
          <div className="flex items-center justify-between p-4 border-b bg-white sticky top-0 z-10">

            <button
              onClick={() => {
                setOpen(!open);
                localStorage.setItem("sidebar", !open);
              }}
              className="text-2xl"
            >
              ☰
            </button>

            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
              <span className="animate-bounce">💸</span>
              Personal Money Tracker
            </h1>

            {/* Profile Icon */}
            <img
              src={getImageSrc()}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border border-gray-300 shadow-sm"
              onError={(e) => {
                e.target.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
              }}
            />

            

          </div>

          {/* Content */}
          <div className="p-6 min-h-[calc(100vh-80px)]">
            <div className="bg-white rounded-xl shadow p-10 text-xl font-semibold">
              <Outlet />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Layout;