import express from "express";
import { addCategories, deleteCategory, getAllCategories } from "../controllers/categoryController.js";

const categoriesRouter=express.Router();

categoriesRouter.route('/').post(addCategories);
categoriesRouter.route('/').get(getAllCategories);
categoriesRouter.route('/:id').delete(deleteCategory);
export default categoriesRouter;