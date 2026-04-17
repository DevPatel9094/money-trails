import React, { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

export default function Budget() {
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [expenses, setExpenses] = useState([]);
  const [budgetInputs, setBudgetInputs] = useState({});
  const [activeEdit, setActiveEdit] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Fetch all data
  const fetchData = async () => {
    try {
      setLoading(true);

      const [catRes, budRes, expRes] = await Promise.all([
        axiosInstance.get("/categories"),
        axiosInstance.get("/budgets"),
        axiosInstance.get("/expense"),
      ]);

      setCategories(catRes.data.data);
      setExpenses(expRes.data.data);

      // 🔹 Convert budgets array → map
      const budgetMap = {};
      const inputs = {};

      budRes.data.budgets.forEach((b) => {
        if (b.categoryId) {
          budgetMap[b.categoryId._id] = b;
          inputs[b.categoryId._id] = b.monthlyBudget;
        }
      });

      setBudgets(budgetMap);
      setBudgetInputs(inputs);

    } catch (error) {
      toast.error("Failed to load budgets");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Save Budget
  const handleSaveBudget = async (categoryId) => {
    const amount = Number(budgetInputs[categoryId]);

    if (!amount || isNaN(amount) || amount <= 0) {
      toast.error("Enter valid amount");
      return;
    }

    try {
      const res = await axiosInstance.post("/budgets", {
        categoryId,
        monthlyBudget: amount,
      });

      setBudgets({
        ...budgets,
        [categoryId]: res.data.budget,
      });

      toast.success("Budget saved 🎯");
      setActiveEdit(null);

    } catch (error) {
      toast.error("Failed to save budget");
    }
  };

  // 🔹 Input change
  const handleInputChange = (categoryId, val) => {
    setBudgetInputs({
      ...budgetInputs,
      [categoryId]: val,
    });
  };

  // 🔹 Calculate spent amount (current month)
  const getSpentAmount = (categoryId) => {
    const now = new Date();

    return expenses
      .filter((e) => {
        if (!e.categoryId || e.categoryId._id !== categoryId) return false;

        const d = new Date(e.date);

        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear()
        );
      })
      .reduce((sum, e) => sum + Number(e.amount), 0);
  };

  // 🔹 Loader
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Monthly Budgets</h1>
            <p className="text-gray-500">
              Track category-wise spending
            </p>
          </div>

          <div className="bg-white px-4 py-2 rounded shadow">
            {new Date().toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {categories.map((cat) => {
            const b = budgets[cat._id];
            const target = b ? b.monthlyBudget : 0;
            const spent = getSpentAmount(cat._id);

            const percent =
              target > 0 ? Math.min((spent / target) * 100, 100) : 0;

            const isOver = target > 0 && spent > target;
            const isEditing = activeEdit === cat._id;

            return (
              <div
                key={cat._id}
                className="bg-white p-6 rounded-xl shadow"
              >
                {/* Header */}
                <h2 className="text-lg font-bold mb-2">
                  {cat.categoryName}
                </h2>

                {/* Amount */}
                <p className="text-2xl font-bold text-blue-600">
                  ₹{spent}
                </p>

                {/* Progress */}
                <div className="w-full h-3 bg-gray-200 rounded mt-3">
                  <div
                    className={`h-full rounded ${
                      isOver ? "bg-red-500" : "bg-green-500"
                    }`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <p className="text-sm mt-2 text-gray-600">
                  {target > 0
                    ? `${percent.toFixed(0)}% of ₹${target}`
                    : "No budget set"}
                </p>

                {/* Edit */}
                {isEditing ? (
                  <div className="mt-4">
                    <input
                      type="number"
                      value={budgetInputs[cat._id] || ""}
                      onChange={(e) =>
                        handleInputChange(cat._id, e.target.value)
                      }
                      className="w-full border p-2 rounded mb-2"
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSaveBudget(cat._id)}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setActiveEdit(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex justify-between items-center">

                    {isOver ? (
                      <span className="text-red-500 text-sm">
                        Over by ₹{spent - target}
                      </span>
                    ) : target > 0 ? (
                      <span className="text-green-600 text-sm">
                        ₹{target - spent} left
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      onClick={() => {
                        setActiveEdit(cat._id);
                        setBudgetInputs({
                          ...budgetInputs,
                          [cat._id]: target || "",
                        });
                      }}
                      className="text-blue-500"
                    >
                      {target ? "Edit" : "Set"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
}