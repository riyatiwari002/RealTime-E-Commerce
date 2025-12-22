import express from 'express';
import { addOrder, getAllOrders, getAllOrdersOfUser, updateOrderStatus } from '../controllers/orderController.js';

const orderRouter=express.Router();
orderRouter.route('/').post(addOrder);
orderRouter.route('/:userId')
.get(getAllOrdersOfUser);
orderRouter.route('/').get(getAllOrders);
orderRouter.route('/:id').put(updateOrderStatus);
export default orderRouter;