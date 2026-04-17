import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";

function ViewExpense() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    categoryId: "",
    note: "",
    title: "",
  });

  // 🔹 Fetch data
  const fetchData = async (searchTerm = search, catId = category) => {
    try {
      const params = {};
      if (searchTerm) params.title = searchTerm;
      if (catId && catId !== "All") params.categoryId = catId;

      const [expRes, catRes] = await Promise.all([
        axiosInstance.get("/expense", { params }),
        axiosInstance.get("/categories"),
      ]);

      setExpenses(expRes.data.data);
      setCategories(catRes.data.data);
    } catch (err) {
      console.log(err)
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchData();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [search, category]);

  // 🔹 Delete
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/expense/${id}`);
      toast.success("Expense deleted!");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  // 🔹 Redundant frontend filter removed as we now filter on server
  const filteredExpenses = expenses;


  // 🔹 Edit
  const handleEdit = (exp) => {
    setEditId(exp._id);
    setFormData({
      date: exp.date?.slice(0, 10),
      amount: exp.amount,
      categoryId: exp.categoryId?._id,
      note: exp.note,
      title: exp.title,
    });
  };

  // 🔹 Update
  const handleUpdate = async () => {
    try {
      await axiosInstance.put(`/expense/${editId}`, formData);
      toast.success("Expense updated!");
      setEditId(null);
      fetchData();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="bg-gray-200 min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-6">View Expenses 📂</h2>

      {/* Edit Form */}
      {editId && (
        <div className="bg-white p-4 mb-6 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-3">Edit Expense</h3>
          <div className="flex flex-wrap gap-3">

            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="border p-2 rounded"
            />

            <input
              type="number"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              className="border p-2 rounded"
            />

            <select
              value={formData.categoryId}
              onChange={(e) =>
                setFormData({ ...formData, categoryId: e.target.value })
              }
              className="border p-2 rounded"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.categoryName}
                </option>
              ))}
            </select>

            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="border p-2 rounded"
            />

            <input
              type="text"
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
              className="border p-2 rounded"
            />

            <button
              onClick={handleUpdate}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              Update
            </button>

            <button
              onClick={() => setEditId(null)}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search + Filter */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded w-1/2"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="All">All</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.categoryName}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      {filteredExpenses.length === 0 ? (
        <p className="text-gray-500">No expenses found 😔</p>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full table-fixed border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Category</th>
                <th className="p-3">Title</th>
                <th className="p-3">Note</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
          </table>

          <div className="h-[60vh] overflow-y-auto">
            <table className="w-full table-fixed border-collapse">
              <tbody className="divide-y">
                {filteredExpenses.map((exp) => (
                  <tr key={exp._id} className="text-center hover:bg-gray-50">

                    <td className="p-3">
                      {new Date(exp.date).toLocaleDateString("en-GB")}
                    </td>

                    <td className="p-3 font-bold text-green-600">
                      ₹ {exp.amount}
                    </td>

                    <td className="p-3">
                      {exp.categoryId?.categoryName}
                    </td>

                    <td className="p-3">{exp.title}</td>

                    <td className="p-3 text-left break-words">
                      {exp.note}
                    </td>

                    <td className="p-3">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(exp)}
                          className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(exp._id)}
                          className="bg-red-500 text-white px-3 py-1 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewExpense;