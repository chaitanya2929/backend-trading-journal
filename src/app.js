const express = require("express");
const app = express();

app.use(express.json());
const errorHandler=require("./middleware/errorMiddleware")

//Routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

app.get("/health", (req, res) => {
  res.json({ status: "Server is healthy." });
});

app.use(errorHandler)
module.exports = app;
