import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import axiosInstance from "../../utils/axiosInstance";


export default function AddExpense() {
  const { register, handleSubmit, reset } = useForm();
  const [categories, setCategories] = useState([]);

  // 🔹 Load categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get("/categories");
        setCategories(res.data.data);
      } catch (err) {
        toast.error("Failed to load categories");
      }
    };

    fetchCategories();
  }, []);

  // 🔹 Submit handler
  const submitHandler = async (data) => {
    if (!data.categoryId) {
      toast.error("Please select a category!");
      return;
    }

    try {
      const payload = {
        title: data.title.trim(), // ✅ ADDED
        categoryId: data.categoryId,
        amount: Number(data.amount),
        date: data.date,
        note: data.note?.trim(),
      };

      await axiosInstance.post("/expense/add", payload);

      toast.success("Expense added successfully!");
      reset();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Error adding expense"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Add New Expense 💸
          </h2>
          <p className="text-gray-500 text-sm">
            Track your daily spending easily
          </p>
        </div>

        <form
          onSubmit={handleSubmit(submitHandler)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Title ✅ NEW */}
          <div>
            <label className="text-sm text-gray-600">Title</label>
            <input
              type="text"
              placeholder="e.g. Grocery shopping"
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              {...register("title", { required: true })}
            />
          </div>

          {/* Amount */}
          <div>
            <label className="text-sm text-gray-600">Amount</label>
            <input
              type="number"
              placeholder="₹ 0.00"
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              {...register("amount", { required: true })}
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm text-gray-600">Category</label>
            <select
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              {...register("categoryId", { required: true })}
            >
              <option value="" disabled hidden>
                Select Category
              </option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.categoryName} {/* ✅ FIXED */}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="text-sm text-gray-600">Date</label>
            <input
              type="date"
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              {...register("date", { required: true })}
            />
          </div>

          {/* Note */}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600">Note</label>
            <textarea
              rows="3"
              placeholder="Optional note..."
              className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              {...register("note")}
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold p-3 rounded-lg transition duration-200"
            >
              ➕ Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}