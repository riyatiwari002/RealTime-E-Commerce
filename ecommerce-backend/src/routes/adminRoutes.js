import express from 'express';
import { changeUserStatus, downloadCsv, getAllUsers, getSalesReport } from '../controllers/adminController.js';

const adminRouter=express.Router();

adminRouter.route('/users').get(getAllUsers);
adminRouter.route('/user/:id/status').patch(changeUserStatus);
adminRouter.route('/reports').get(getSalesReport);
adminRouter.route('/csv').get(downloadCsv);

export default adminRouter;