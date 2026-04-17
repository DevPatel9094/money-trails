import { useEffect, useState } from "react";
import { Link } from "react-router";
import axiosInstance from "../../utils/axiosInstance";

function ManageAllUsers() {
    const [users, setUsers] = useState([]);
    const [showDelete, setShowDelete] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

   useEffect(() => {
    const fetchUsers = async () => {
        try {
            const response = await axiosInstance.get("/admin/users");

            const filteredUsers = response.data.filter(
                user => user.role !== "admin"
            );

            setUsers(filteredUsers);
        } catch (err) {
            console.log(err);
        }
    };

    fetchUsers();
}, []);

    const deleteUser = (id) => {
        setSelectedId(id);
        setShowDelete(true);
    };

    const confirmDelete = async () => {
  try {
    await axiosInstance.delete(`/admin/user/${selectedId}`);

    setUsers(prev => prev.filter(u => u._id !== selectedId));
    setShowDelete(false);
    setSelectedId(null);

  } catch (err) {
    console.log(err);
  }
};

    return (
        <div className="p-10 bg-gray-100 min-h-screen">
            {/* BACK BUTTON */}
            <div className="mt-6">
                <Link
                    to="/admin"
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                    ← Back
                </Link>
            </div>

            {/* HEADER */}
            <div className="text-center mb-8">
                <div className="flex justify-center items-center gap-2">
                    <span className="text-2xl">👥</span>
                    <h2 className="text-2xl font-bold text-blue-500">
                        Manage All Users
                    </h2>
                </div>
                <div className="w-28 h-1 bg-blue-500 mx-auto mt-2 rounded-full"></div>
            </div>

            {/* TABLE CONTAINER */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <table className="w-full border-collapse">

                    <thead className="bg-blue-50">
                        <tr>
                            <th className="p-3">ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((u, index) => (
                            <tr
                                key={u._id}
                                className="text-center border-b border-gray-200"
                            >
                                <td className="p-3">{index + 1}</td>
                                <td>{u.name}</td>
                                <td>{u.email}</td>

                                <td>
                                    <span
                                        className={`font-bold ${u.status === "active"
                                            ? "text-green-500"
                                            : "text-red-500"
                                            }`}
                                    >
                                        {u.status === "active" ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                <td>
                                    <button
                                        onClick={() => deleteUser(u._id)}
                                        className="px-3 py-1.5 bg-red-500 text-white rounded-md font-bold hover:bg-red-600 transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            {/* MODAL */}
            {showDelete && (
                <div className="fixed inset-0  flex justify-center items-center">
                    <div className="bg-white p-8 rounded-xl text-center w-80 shadow-2xl">

                        <div className="text-4xl text-red-500 mb-2">⚠️</div>

                        <h2 className="text-xl font-semibold mb-2">
                            Delete User?
                        </h2>

                        <p className="text-gray-500 text-sm">
                            Are you sure you want to delete this user?
                        </p>

                        <div className="mt-5 flex justify-center gap-4">

                            <button
                                onClick={() => setShowDelete(false)}
                                className="px-4 py-2 border border-gray-300 rounded-md bg-gray-100 hover:bg-gray-200"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                </div>
            )}



        </div>
    );
}

export default ManageAllUsers;