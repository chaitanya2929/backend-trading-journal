const Task = require("../models/Task");
const mongoose = require("mongoose");
const asyncHandler = require("../utils/asyncHandler");
const {
  createTaskService,
  getTasksService,
  getTaskByIdService,
  updateTaskService,
  deleteTaskService,
} = require("../services/taskService");

// CREATE TASK
exports.createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority } = req.body;

  if (!title || title.trim() === "") {
    res.status(400);
    throw new Error("Task title is required");
  }

  const task = await createTaskService(req.body, req.user._id);

  res.status(201).json({
    success: true,
    data: task,
    message: "Task created successfully",
  });
});

// GET ALL TASKS
exports.getTasks = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { user: req.user._id };

  if (req.query.status) {
    filter.status = req.query.status;
  }

  if (req.query.priority) {
    filter.priority = req.query.priority;
  }

  if (req.query.search) {
    filter.$or = [
      { title: { $regex: req.query.search, $options: "i" } },
      { description: { $regex: req.query.search, $options: "i" } },
    ];
  }

  if (req.query.from || req.query.to) {
    filter.createdAt = {};

    if (req.query.from) {
      filter.createdAt.$gte = new Date(req.query.from);
    }
    if (req.query.to) {
      filter.createdAt.$lte = new Date(req.query.to);
    }
  }

  const sort = req.query.sort ? { [req.query.sort]: 1 } : { createdAt: -1 };

  const { tasks, total } = await getTasksService(filter, {
    sort,
    skip,
    limit,
  });

  res.status(200).json({
    success: true,
    data: { tasks, total, page, limit },
    message: "Tasks fetched successfully",
  });
});

// GET SINGLE TASK
exports.getTaskById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }

  const task = await getTaskByIdService(req.params.id, req.user._id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.status(200).json({
    success: true,
    data: task,
    message: "Task fetched successfully",
  });
});

// UPDATE TASK
exports.updateTask = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }

  const task = await getTaskByIdService(req.params.id, req.user._id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  const updatedTask = await updateTaskService(task, req.body);

  res.status(200).json({
    success: true,
    data: updatedTask,
    message: "Task updated successfully",
  });
});

// DELETE TASK
exports.deleteTask = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }

  const task = await getTaskByIdService(req.params.id, req.user._id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  await deleteTaskService(task);

  res.status(200).json({
    success: true,
    data: null,
    message: "Task deleted successfully",
  });
});
