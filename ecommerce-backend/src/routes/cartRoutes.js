import express from 'express';
import verifyToken from '../middlewares/authMiddleware.js';
import { addToCart, clearCart, getCartByUserId, removeCartItem, removeOrderItem } from '../controllers/cartController.js';

const cartRouter=express.Router();

cartRouter.route('/').post(addToCart);
cartRouter.route('/:id').get(verifyToken,getCartByUserId);
cartRouter.route('/item/:id').delete(removeCartItem);
cartRouter.route('/carts/:cartId').delete(removeOrderItem);
cartRouter.route('/clear/:userId').delete(clearCart);

export default cartRouter;