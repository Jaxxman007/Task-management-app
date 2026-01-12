import Task from '../models/Task.js';
import User from '../models/User.js';

export const getDashboard = async (req, res) => {
  const userId = req.session.user._id;
  const [todo, inProgress, done, users] = await Promise.all([
    Task.find({ createdBy: userId, status: 'todo' }).populate('assignedTo'),
    Task.find({ createdBy: userId, status: 'in-progress' }).populate('assignedTo'),
    Task.find({ createdBy: userId, status: 'done' }).populate('assignedTo'),
    User.find({}, 'name email')
  ]);
  res.render('dashboard', {
    title: 'Dashboard',
    columns: { todo, inProgress, done },
    users
  });
};

export const createTaskPage = (req, res) => {
  res.render('tasks/create', { title: 'Create Task' });
};

export const editTaskPage = async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  if (!task) {
    req.flash('error', 'Task not found');
    return res.redirect('/tasks/dashboard');
  }
  res.render('tasks/edit', { title: 'Edit Task', task });
};

export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    await Task.create({
      title,
      description,
      status: status || 'todo',
      createdBy: req.session.user._id
    });
    req.flash('success', 'Task created');
    res.redirect('/tasks/dashboard');
  } catch (err) {
    req.flash('error', 'Failed to create task');
    res.redirect('/tasks/create');
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.taskId,
      { status },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    req.flash('success', 'Status updated');
    res.redirect('/tasks/dashboard');
  } catch (err) {
    res.status(400).json({ message: 'Failed to update status' });
  }
};

export const assignTask = async (req, res) => {
  try {
    const { userId } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.taskId,
      { assignedTo: userId },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    req.flash('success', 'Task assigned');
    res.redirect('/tasks/dashboard');
  } catch (err) {
    res.status(400).json({ message: 'Failed to assign task' });
  }
};

export const getTasksForUser = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.params.userId }).populate('assignedTo createdBy');
    res.json(tasks);
  } catch (err) {
    res.status(400).json({ message: 'Failed to fetch tasks' });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.taskId);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    req.flash('success', 'Task deleted');
    res.redirect('/tasks/dashboard');
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete task' });
  }
};

export const getTasksByStatus = async (req, res) => {
  try {
    const tasks = await Task.find({ status: req.params.status }).populate('assignedTo createdBy');
    res.json(tasks);
  } catch (err) {
    res.status(400).json({ message: 'Failed to fetch tasks by status' });
  }
};
