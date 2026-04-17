import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../components/Login";
import Register from "../components/Register";
import ForgotPassword from "../components/ForgotPassword";
import ResetPassword from "../components/ResetPassword";


//*  User  "//
import Layout from "../components/user/Layout";
import Dashboard from "../components/user/Dashboard";
import AddExpense from "../components/user/AddExpense";
import ViewExpense from "../components/user/ViewExpense";
import Category from "../components/user/Category";
import Budget from "../components/user/Budget";
import Report from "../components/user/Report";
import Settings from "../components/user/Settings";

//* Admin *//
import AdminDashboard from "../components/admin/AdminDashboard";
import ManageAllUsers from "../components/admin/ManageAllUsers";
import Setting from "../components/admin/Setting";




import ProtectedRoute from "../components/ProtectedRoute";

const router = createBrowserRouter([
    // Public routes
    { path: "/", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "/forgotpassword", element: <ForgotPassword /> },
    { path: "/resetpassword", element: <ResetPassword /> },

    // Protected User Routes
    {
        path: "/user",
        element: (
            <ProtectedRoute allowedRoles={"user"}>
                <Layout />
            </ProtectedRoute>
        ),
        children: [
            { index: true, element: <Dashboard /> },
            { path: "addexpense", element: <AddExpense /> },
            { path: "viewexpense", element: <ViewExpense /> },
            { path: "category", element: <Category /> }, 
            { path: "budget", element: <Budget /> },
            { path: "report", element: <Report /> },
            { path: "settings", element: <Settings /> },
        ],
    },

    // Protected Admin Routes
    {
        path: "/admin",
        element: (
            <ProtectedRoute allowedRoles={"admin"}>
                <AdminDashboard />
            </ProtectedRoute>
        ),
    },
    { 
        path: "/admin/manageallusers", 
        element: (
            <ProtectedRoute allowedRoles={"admin"}>
                <ManageAllUsers />
            </ProtectedRoute>
        ) 
    },
    { 
        path: "/admin/setting", 
        element: (
            <ProtectedRoute allowedRoles={"admin"}>
                <Setting />
            </ProtectedRoute>
        ) 
    },
]);

const AppRouter = () => {
    return <RouterProvider router={router}></RouterProvider>
}
export default AppRouter