import express from 'express';
import verifyToken from '../middlewares/authMiddleware.js';
import { getLoginUserInfo, Login, Register, updatePassword, updateUserInfo} from "../controllers/authController.js";

const authRouter=express.Router();

authRouter.route('/register').post(Register);
authRouter.route('/login').post(Login);
authRouter.route('/loginUser/:id').get(verifyToken,getLoginUserInfo);
authRouter.route('/update/:id').put(verifyToken,updateUserInfo);
authRouter.route('/updatePassword/:id').put(verifyToken,updatePassword);

export default authRouter;