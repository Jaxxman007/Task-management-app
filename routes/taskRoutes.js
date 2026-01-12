import { Router } from 'express';
import {
  getDashboard,
  createTaskPage,
  editTaskPage,
  createTask,
  updateTaskStatus,
  assignTask,
  getTasksForUser,
  deleteTask,
  getTasksByStatus
} from '../controllers/taskController.js';
import { isAuthenticated } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/dashboard', isAuthenticated, getDashboard);
router.get('/create', isAuthenticated, createTaskPage);
router.get('/edit/:taskId', isAuthenticated, editTaskPage);

router.post('/', isAuthenticated, createTask);
router.patch('/:taskId/status', isAuthenticated, updateTaskStatus);
router.patch('/:taskId/assign', isAuthenticated, assignTask);
router.get('/user/:userId', isAuthenticated, getTasksForUser);
router.delete('/:taskId', isAuthenticated, deleteTask);
router.get('/status/:status', isAuthenticated, getTasksByStatus);

export default router;
