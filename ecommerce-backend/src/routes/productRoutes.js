import express from 'express';
import { addProduct, deleteProduct, getAllProducts, getProductByCategoryId, updateProduct } from '../controllers/productController.js';
import multer from 'multer';
import path from 'path';


const upload=multer({storage:multer.diskStorage({
    destination:function (req,file,cb){
        cb(null,'./images');
    },
    filename:function (req,file,cb){
        cb(null,file.fieldname+"_"+Date.now()+""+path.extname(file.originalname))
    }
})})

const productRouter=express.Router();

productRouter.post('/',upload.single('Image'),addProduct);
productRouter.route('/').get(getAllProducts);
productRouter.route('/:id').get(getProductByCategoryId);
productRouter.route('/:id').put(updateProduct);
productRouter.route('/:id').delete(deleteProduct);

export  {productRouter,upload};