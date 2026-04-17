import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";


export default function Category() {
  const { register, handleSubmit, reset } = useForm();
  const [categories, setCategories] = useState([]);

  // 🔹 Fetch categories from backend
  const fetchCategories = async () => {
    try {
      const res = await axiosInstance.get("/categories");
      setCategories(res.data.data);
    } catch (error) {
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 🔹 Add Category
  const submitHandler = async (data) => {
    const name = data.name.trim();
    if (!name) return;

    try {
      await axiosInstance.post("/categories/add", {
        categoryName: name,
      });

      toast.success("Category added successfully!");
      reset();
      fetchCategories(); // refresh list
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Error adding category"
      );
    }
  };

  // 🔹 Delete Category
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/categories/${id}`);
      toast.success("Category deleted!");
      fetchCategories();
    } catch (error) {
      toast.error("Failed to delete category");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Categories 📂
        </h2>
        <p className="text-gray-500 text-sm">
          Manage your expense categories
        </p>
      </div>

      {/* Add Category */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <form
          onSubmit={handleSubmit(submitHandler)}
          className="flex flex-col md:flex-row gap-4"
        >
          <input
            type="text"
            placeholder="Enter category name..."
            className="flex-1 p-3 border border-gray-200 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-400 outline-none"
            {...register("name", { required: true })}
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            ➕ Add Category
          </button>
        </form>
      </div>

      {/* List Heading */}
      <h3 className="text-xl font-bold text-gray-900 mb-3">
        📂 Categories List
      </h3>

      {/* Category List */}
      <div className="bg-white rounded-xl shadow-sm max-h-[300px] overflow-y-auto">
        {categories.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No categories added
          </div>
        ) : (
          categories.map((cat) => (
            <div
              key={cat._id}
              className="px-6 py-4 border-b last:border-none flex items-center justify-between hover:bg-gray-50 transition"
            >
              <span className="font-medium text-gray-700">
                {cat.categoryName}
              </span>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(cat._id)}
                className="text-red-500 hover:text-red-600 text-sm"
              >
                ❌ Delete
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  );
}