import express from 'express'
import { createMessageType, createPriority, createRepeat, createTask, createWork, getAllWork, getCompleteWork, getCreateWork, getDashboardData, getDonut, getMessageType, getPriority, getRepeat, getTasks, getWorkByIdE, getWorkByIdW, updateWork } from '../Controllers/adminWorkController.js';
import verifyToken from '../Middleware/authMiddleware.js';

const router = express.Router();



router.post('/addWork',verifyToken,  createWork);
router.post('/addTask',verifyToken,  createTask);
router.post('/addRepeat',verifyToken,  createRepeat);
router.post('/addMessageType',verifyToken,  createMessageType);
router.post('/addPriority',verifyToken,  createPriority);

router.get('/workByIdW',verifyToken,  getWorkByIdW);
router.get('/workByIdE',verifyToken,  getWorkByIdE);
router.get('/workList',verifyToken, getAllWork);
router.get('/tasks',verifyToken,  getTasks);
router.get('/repeat',verifyToken,  getRepeat);
router.get('/messageType',verifyToken,  getMessageType);
router.get('/Priority',verifyToken,  getPriority);
router.get('/dashboardCard',verifyToken,  getDashboardData);
router.get('/completeWork',verifyToken,  getCompleteWork);
router.get('/createWork',verifyToken,  getCreateWork);
router.get('/donut',verifyToken,  getDonut);

router.put('/updateWork',verifyToken, updateWork)

export default router;
