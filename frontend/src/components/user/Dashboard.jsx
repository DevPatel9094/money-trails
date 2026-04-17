import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);

  // 🔹 Fetch all data
  const fetchData = async () => {
    try {
      const [expRes, catRes, budRes] = await Promise.all([
        axiosInstance.get("/expense"),
        axiosInstance.get("/categories"),
        axiosInstance.get("/budgets"),
      ]);

      setExpenses(expRes.data.data);
      setCategories(catRes.data.data);
      setBudgets(budRes.data.budgets);

    } catch (err) {
      toast.error("Failed to load dashboard data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Total Expense
  const totalExpense = expenses.reduce(
    (acc, curr) => acc + Number(curr.amount),
    0
  );

  // 🔹 Total Budget
  const totalBudget = budgets.reduce(
    (acc, curr) => acc + Number(curr.monthlyBudget),
    0
  );

  // 🔹 Remaining Balance
  const remainingBalance = totalBudget - totalExpense;

  // 🔹 Pie Chart Data (category-wise spend)
  const data = categories.map((cat) => {
    const spent = expenses
      .filter((e) => e.categoryId?._id === cat._id)
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const budget = budgets.find(
      (b) => b.categoryId?._id === cat._id
    );

    return {
      name: cat.categoryName,
      value: spent,
      budget: budget?.monthlyBudget || 0,
    };
  }).filter((d) => d.value > 0);

  const COLORS = [
    "#fbbf24",
    "#22c55e",
    "#8b5cf6",
    "#f87171",
    "#3b82f6",
    "#a78bfa",
  ];

  return (
    <div className="space-y-10">

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Total Expense */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-400 text-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Total Expense</h2>
          <p className="text-2xl font-bold mt-2">
            ₹{totalExpense.toLocaleString()}
          </p>
        </div>

        {/* Total Budget ✅ */}
        <div className="bg-gradient-to-r from-green-500 to-green-400 text-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Total Budget</h2>
          <p className="text-2xl font-bold mt-2">
            ₹{totalBudget.toLocaleString()}
          </p>
        </div>

        {/* Remaining Balance ✅ */}
        <div className={`p-5 rounded-xl shadow text-white ${
          remainingBalance < 0
            ? "bg-gradient-to-r from-red-500 to-red-400"
            : "bg-gradient-to-r from-purple-500 to-purple-400"
        }`}>
          <h2 className="text-lg font-semibold">Remaining Balance</h2>
          <p className="text-2xl font-bold mt-2">
            ₹{remainingBalance.toLocaleString()}
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Recent Expenses */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-xl font-bold text-gray-800">
            Recent Expenses
          </h2>

          <table className="w-full text-left mt-4">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="py-2">Category</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {expenses.slice(0, 5).map((exp) => (
                <tr key={exp._id} className="border-b">
                  <td className="py-2">
                    {exp.categoryId?.categoryName}
                  </td>
                  <td>₹{exp.amount}</td>
                  <td>
                    {new Date(exp.date).toLocaleDateString("en-GB")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-5 rounded-xl shadow">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              Spending By Category
            </h2>
            <div className="w-full h-[4px] bg-gray-300 mt-3"></div>
          </div>

          <div className="flex items-center justify-between">
            <PieChart width={220} height={220}>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>

            {/* Category Summary */}
            <div className="w-44">
              {data.map((item, index) => {
                const isOver = item.budget > 0 && item.value > item.budget;

                return (
                  <div
                    key={index}
                    className="flex flex-col py-2 border-b last:border-none"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold">
                        {item.name}
                      </span>
                      <span className="text-sm">
                        ₹{item.value}
                      </span>
                    </div>

                    {/* Budget indicator */}
                    {item.budget > 0 && (
                      <span className={`text-xs ${
                        isOver ? "text-red-500" : "text-green-600"
                      }`}>
                        {isOver
                          ? `Over by ₹${item.value - item.budget}`
                          : `₹${item.budget - item.value} left`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;