const mongoose = require("mongoose");
const User = require("../models/User");
const Task = require("../models/Task");

const deleteUserWithTasksService = async (userId) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    await Task.deleteMany({ user: userId }).session(session);
    await User.findByIdAndDelete(userId).session(session);

    await session.commitTransaction();
    session.endSession();
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

module.exports = { deleteUserWithTasksService };
