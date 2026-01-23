const Task = require("../models/Task");

const createTaskService = async (data, userId) => {
  const task = await Task.create({
    ...data,
    user: userId,
  });
  return task;
};

const getTasksService = async (filter, options) => {
  const { sort, skip, limit } = options;
  const tasks = await Task.find(filter).sort(sort).skip(skip).limit(limit);

  const total = await Task.countDocuments(filter);
  return { tasks, total };
};

const getTaskByIdService = async (taskId, userId) => {
  return Task.findOne({ _id: taskId, user: userId });
};

const updateTaskService = async (task, updates) => {
  const allowedFields = ["title", "description", "status", "priority"];

  allowedFields.forEach((field) => {
    if (updates[field] != undefined) {
      task[field] = updates[field];
    }
  });

  Object.assign(task, updates);
  return task.save();
};

const deleteTaskService = async (task) => {
  return task.deleteOne();
};

module.exports = {
  createTaskService,
  getTasksService,
  getTaskByIdService,
  updateTaskService,
  deleteTaskService,
};
