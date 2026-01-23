const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getAllTasks,
  getTaskById,
  deleteAnyTask,
  deleteUserWithTasksService,
} = require("../controllers/adminController");

router.use(protect);
router.use(authorize("admin"));

router.get("/users", getAllUsers);
router.get("/tasks", getAllTasks);
router.get("/tasks/:id", getTaskById);
router.delete("/tasks/:id", deleteAnyTask);
router.delete("/users/:id", deleteUserWithTasksService);

module.exports = router;
