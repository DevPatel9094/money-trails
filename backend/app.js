require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { dbConnection } = require("./src/utils/dbConection");
const userRoutes = require("./src/routes/userRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const otpRoutes = require("./src/routes/otpRoutes");
const expenseRoutes = require("./src/routes/expenseRoutes");
const categoryRoutes = require("./src/routes/categoryRoutes");
const budgetRoutes = require("./src/routes/budgetRoutes");
const reportRoutes = require("./src/routes/reportRoutes");
const app = express();

const PORT = process.env.PORT || 4000;

dbConnection();
app.use(express.json());
app.use(cors());

// iamge upload karva mate //
app.use("/uploads", express.static("uploads"));

app.use("/user", otpRoutes)
app.use("/user", userRoutes);
app.use("/expense", expenseRoutes)
app.use("/categories", categoryRoutes);
app.use("/budgets", budgetRoutes);


app.use("/reports", reportRoutes);
app.use("/admin", adminRoutes);


app.get("/", (req, res) => {
    res.send("<h1>User Page</h1>");
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
})

