import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    console.log(role);

    // 🚫 Not logged in → go to login
    if (!token) {
        return <Navigate to="/" replace />;
    }

    if(role != allowedRoles){
        return <Navigate to="/" replace />;
    }



    // ✅ Authorized
    return children;
};

export default ProtectedRoute;