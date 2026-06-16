const taskModel = require("../models/task.model");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

async function createTask(req, res) {
  const { title, description, priority } = req.body;

  const task = await taskModel.create({
    title,
    description,
    priority,
    user: req.user.id,
  });
  res.status(201).json({
    message: "Task created successfully",
    task,
  });
}

async function getTask(req, res) {
  const tasks = await taskModel.find();
  res.status(200).json({
    message: "Task fetch successfully",
    tasks,
  });
}

async function getMyTask(req, res) {
  const tasks = await taskModel.find({ user: req.user.id });
  res.status(200).json({
    message: "my tasks",
    tasks,
  });
}

async function search(req, res) {
  const search = req.query.search;

  const task = await taskModel.find({
    title: { $regex: search, $options: "i" },
  });
  res.status(200).json({
    message: "task fetch successfully",
    task,
  });
}

async function filter(req, res) {
  const status = req.query.status;
  const tasks = await taskModel.find({
    status: status,
  });
  res.status(200).json({
    message: "Tasks filtered by " + status,
    tasks,
  });
}

async function pagination(req, res) {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const skip = (page - 1) * limit;

  const task = await taskModel.find().skip(skip).limit(limit);
  res.status(200).json({
    task,
  });
}

async function sorting(req, res) {
  const sortOption = {};
  const sort = req.query.sort;

  if (sort == "latest") {
    sortOption.createdAt = -1;
  } else {
    sortOption.createdAt = 1;
  }
  const tasks = await taskModel.find().sort(sortOption);
  res.status(200).json({
    message: "total tasks",
    tasks,
  });
}

async function updateTask(req, res) {
  const { id } = req.params;

  const task = await taskModel.findById(id);
  if (!task) {
    return res.status(404).json({
      message: "Task Not Found",
    });
  }
  if (task.user.toString() !== req.user.id) {
    return res.status(403).json({
      message: "Not allowed to update this task",
    });
  }

  const { title, description, priority, status } = req.body;
  const tasks = await taskModel.findByIdAndUpdate(
    id,
    { title, description, priority, status },
    { new: true },
  );

  res.status(200).json({
    message: "Task Updated successfully",
  });
}

async function deleteTask(req, res) {
  const { id } = req.params;

  const task = await taskModel.findById(id);
  if (!task) {
    return res.status(404).json({
      message: "Task Not Found",
    });
  }
  if (task.user.toString() !== req.user.id && req.user.role !== "admin") {
    return res.status(403).json({
      message: "Not allowed to delete this task",
    });
  }

  await taskModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "Task Deleted successfully",
  });
}

async function getSingleTask(req, res) {
  const { id } = req.params;
  const task = await taskModel.findById(id);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.status(200).json({ message: "Task fetched successfully", task });
}

async function uploadTask(req, res) {
  const { id } = req.params;

  const task = await taskModel.findById(id);
  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }
  task.file = req.file.path;
  await task.save();
  res.status(200).json({
    message: "File uploaded successfully",
    task,
  });
}

async function getTaskStats(req, res) {
  const userId = req.user.id;
  const total = await taskModel.countDocuments({
    user: userId,
  });
  const completed = await taskModel.countDocuments({
    user: userId,
    status: "completed",
  });
  const pending = await taskModel.countDocuments({
    user: userId,
    status: "pending",
  });
  const inProgress = await taskModel.countDocuments({
    user: userId,
    status: "inprogress",
  });
  res.status(200).json({
    total,
    completed,
    pending,
    inProgress,
  });
}

module.exports = {
  createTask,
  getTask,
  getMyTask,
  search,
  filter,
  pagination,
  sorting,
  updateTask,
  deleteTask,
  getSingleTask,
  uploadTask,
  upload,
  getTaskStats
};
