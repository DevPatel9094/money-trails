import React, { useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { toast } from "react-toastify";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Report() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Generate Report
  const handleGenerate = async () => {
    if (!fromDate || !toDate) {
      toast.error("Please select both dates");
      return;
    }

    try {
      setLoading(true);

      const res = await axiosInstance.post("/reports/generate", {
        fromDate,
        toDate,
      });

      setReport(res.data.data);
      toast.success("Report generated successfully!");
    } catch (err) {
      toast.error("Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Download PDF
  const downloadPDF = () => {
    if (!report) {
      toast.error("Generate report first!");
      return;
    }

    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text("Expense Report", 14, 20);

    // Date range
    doc.setFontSize(11);
    doc.text(`From: ${fromDate}`, 14, 30);
    doc.text(`To: ${toDate}`, 120, 30);

    // Total
    doc.setFontSize(12);
    doc.text(`Total Expense: RS.${report.totalExpense}`, 14, 40);

    // Table Data
    const tableData = report.expenses.map((exp) => [
      exp.title,
      exp.categoryId?.categoryName || "-",
      `RS.${String(exp.amount)}`,
      new Date(exp.date).toLocaleDateString("en-GB"),
    ]);

    // Table
    autoTable(doc, {
      startY: 50,
      head: [["Title", "Category", "Amount", "Date"]],
      body: tableData,
    });

    // Save PDF
    doc.save("expense-report.pdf");
  };

  return (
    <div className="h-screen bg-gray-100 p-6 flex flex-col">
      <div className="max-w-6xl mx-auto flex flex-col flex-1 overflow-hidden">

        {/* Header */}
        <h2 className="text-2xl font-bold mb-4">
          📊 Money tracker Report
        </h2>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow mb-4 flex flex-wrap gap-4 items-end">
          <div>
            <label className="text-sm text-gray-600">From</label>
            <input
              type="date"
              className="block p-2 border rounded mt-1"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">To</label>
            <input
              type="date"
              className="block p-2 border rounded mt-1"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleGenerate}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              {loading ? "Generating..." : "Generate"}
            </button>

            <button
              onClick={downloadPDF}
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg"
            >
              📄 PDF
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">

          {report && (
            <>
              {/* Total */}
              <div className="bg-green-500 text-white p-5 rounded-xl shadow">
                <h3 className="text-lg font-semibold">Total Expense</h3>
                <p className="text-2xl font-bold mt-2">
                  ₹{report.totalExpense.toLocaleString()}
                </p>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl shadow flex flex-col">

                <div className="p-4 border-b font-bold text-lg">
                  Expense Details
                </div>

                {/* Scrollable Table */}
                <div className="flex-1 overflow-y-auto max-h-[400px]">
                  <table className="w-full text-left">
                    <thead className="sticky top-0 bg-gray-100">
                      <tr>
                        <th className="p-3">Title</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Date</th>
                      </tr>
                    </thead>

                    <tbody>
                      {report.expenses.map((exp) => (
                        <tr key={exp._id} className="border-b">
                          <td className="p-3">{exp.title}</td>
                          <td>{exp.categoryId?.categoryName}</td>
                          <td>₹{exp.amount}</td>
                          <td>
                            {new Date(exp.date).toLocaleDateString("en-GB")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Report;