const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getAllTasks,
  deleteAnyTask,
} = require("../controllers/adminController");

router.use(protect);
router.use(authorize("admin"));

router.get("/users", getAllUsers);
router.get("/tasks", getAllTasks);
router.delete("/tasks/:id", deleteAnyTask);

module.exports = router;
