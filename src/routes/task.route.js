const express = require("express");
const middleware = require("../middlewares/auth.middleware");
const taskController = require("../controllers/task.controller");
const router = express.Router();
const taskValidation = require("../validations/task.validation");
const validate = require("../middlewares/validate");

router.post(
  "/",
  middleware.isAuthenticated,
  taskValidation.createTaskValidation,
  validate,
  taskController.createTask
);

router.get("/", middleware.isAuthenticated, taskController.getTask);

router.get("/my", middleware.isAuthenticated, taskController.getMyTask);

router.get("/search", middleware.isAuthenticated, taskController.search);

router.get("/filter", middleware.isAuthenticated, taskController.filter);

router.get("/pagination", middleware.isAuthenticated, taskController.pagination);

router.get("/sort", middleware.isAuthenticated, taskController.sorting);

router.get("/:id", middleware.isAuthenticated, taskController.getSingleTask);

router.put("/:id", middleware.isAuthenticated, taskController.updateTask);

router.delete("/:id", middleware.isAuthenticated, taskController.deleteTask);

router.post("/:id/upload", middleware.isAuthenticated, taskController.upload.single("file"), taskController.uploadTask);
router.get('/stats',middleware.isAuthenticated,taskController.getTaskStats)

router.get(
  '/admin/users',
  middleware.isAuthenticated,
  isAdmin,
  adminController.getAllUsers
);
module.exports = router;
