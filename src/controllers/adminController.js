const User = require("../models/User");
const Task = require("../models/Task");
const mongoose = require("mongoose");
const asyncHandler = require("../utils/asyncHandler");
const { deleteUserWithTasksService } = require("../services/adminService");

exports.getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");
  res.status(200).json(users);
});

exports.getAllTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find();
  res.status(200).json(tasks);
});

exports.getTaskById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.status(200).json(task);
});

exports.deleteAnyTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  await task.deleteOne();
  res.status(200).json({ message: "Task deleted by admin" });
});

exports.deleteUserWithTasksService = asyncHandler(async (req, res) => {
  await deleteUserWithTasksService(req.params.id);

  res.status(200).json({
    success: true,
    data: null,
    message: "User and all tasks deleted successfully",
  });
});
