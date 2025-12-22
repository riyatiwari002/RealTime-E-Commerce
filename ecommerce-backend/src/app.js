import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRouter from './routes/authRoutes.js';
import categoriesRouter from './routes/categoryRoutes.js';
import {productRouter} from './routes/productRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import adminRouter from './routes/adminRoutes.js';
import cartRouter from './routes/cartRoutes.js';
const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/images',express.static("images"));
connectDB();

app.use('/api/auth',authRouter);
app.use('/api/categories',categoriesRouter);
app.use('/api/products/',productRouter);
app.use('/api/orders',orderRouter);
app.use('/api/admin',adminRouter);
app.use('/api/cart',cartRouter);
export default app;


