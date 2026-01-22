const mongoose = require("mongoose");
const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

// CREATE TASK
exports.createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority } = req.body;

  if (!title || title.trim() === "") {
    res.status(400);
    throw new Error("Task title is required");
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    user: req.user._id,
  });

  res.status(201).json(task);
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

  let sort = {};
  if (req.query.sort) {
    sort[req.query.sort] = 1;
  } else {
    sort.createdAt = -1;
  }

  const tasks = await Task.find(filter).sort(sort).skip(skip).limit(limit);

  const total = await Task.countDocuments(filter);

  res.status(200).json({
    page,
    limit,
    total,
    tasks,
  });
});

// GET SINGLE TASK
exports.getTaskById = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }

  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.status(200).json(task);
});

// UPDATE TASK
exports.updateTask = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }

  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  task.title = req.body.title ?? task.title;
  task.description = req.body.description ?? task.description;
  task.status = req.body.status ?? task.status;
  task.priority = req.body.priority ?? task.priority;

  const updatedTask = await task.save();
  res.status(200).json(updatedTask);
});

// DELETE TASK
exports.deleteTask = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    res.status(400);
    throw new Error("Invalid task ID format");
  }

  const task = await Task.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  await task.deleteOne();
  res.status(200).json({ message: "Task deleted successfully" });
});
