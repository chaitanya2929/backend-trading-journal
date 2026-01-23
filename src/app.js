const express = require("express");
const app = express();
const morgan=require("morgan")

if (process.env.NODE_ENV === "development"){
  app.use(morgan("dev"))
}

app.use(express.json());
const errorHandler = require("./middleware/errorMiddleware");
const apiLimiter = require("./middleware/rateLimitMiddleware");
app.use("/api", apiLimiter);

//Routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));


app.get("/health", (req, res) => {
  res.json({ status: "Server is healthy." });
});

app.use(errorHandler);
module.exports = app;
