import ProductModel from "../models/Product.js";

const addProduct=async(req,res)=>{
    
    try {
    //      console.log("Body:", req.body); 
    // console.log("File:", req.file); 
        const {name,description,price,stock,categoryId}=req.body;
        const image=req.file?req.file.filename:null;
        
        const createNewProduct=new ProductModel({
            name,
            description,
            price,
            stock,
            categoryId,
            image
        })
        await createNewProduct.save();
        return res.status(201).json({
            status:201,
            message:"product added successfully",
            product:createNewProduct
        })
    } catch (error) {
       return  res.status(500).json({
            status:500,
            message:error.message
        })
    }
}
const getAllProducts=async(req,res)=>{
    try {
        const page=parseInt(req.query.page) || 1;
        const limit=10;
        const totalProducts=await ProductModel.countDocuments();
        const totalPages=Math.ceil(totalProducts/limit);
        const nextPage=page<totalPages?page+1:null;
        
        
         
        const getAllPro=await ProductModel.find().skip((page-1)*limit).limit(limit);

        if(!getAllPro || getAllPro.length===0)
        {
            return res.status(404).json({
                status:404,
                message:"No product found"
        })
        }
        return res.status(200).json({
            status:200,
            message:"fetched all products",
            getAllPro:getAllPro,
            page,
            nextPage,
            totalPages,
            totalProducts

        })
    } catch (error) {
        res.status(500).json({
            status:500,
            message:error.message
        })
    }
}

// const getProductById=async(req,res)=>{
//     try {
//         const id=req.params.id;
//         const getProById=await ProductModel.findById(id);
//         if(!getProById || getProById.length===0)
//         {
//            return res.status(404).json({
//                 status:404,
//                 message:"product not found"
             
//             })
//         }
//         return res.status(200).json({
//             status:200,
//             message:"product fetched successfully",
//             product:getProById
//         })
//     } catch (error) {
//         res.status(500).json({
//             status:500,
//             message:error.message,
//         })
//     }
// }

// =====
const getProductByCategoryId=async(req,res)=>{
    try {
        const categoryId=req.params.id;
        const getProByCatId=await ProductModel.find({categoryId});
        if(!getProByCatId)
        {
           return res.status(404).json({
                status:404,
                message:"product not found"
             
            })
        }
        return res.status(200).json({
            status:200,
            message:"product fetched successfully",
            getAllPro:getProByCatId
        })
    } catch (error) {
        res.status(500).json({
            status:500,
            message:error.message,
        })
    }
}


const updateProduct=async(req,res)=>{
    try {
        const id=req.params.id;
        const {price,stock,description}=req.body;
        if(!price && !stock && !description){
           return res.status(400).json({
             status:400,
             message:"Atleast one  fields is required to update"
            })
        }
        const updateProduct=await ProductModel.findByIdAndUpdate(id,{price,stock,description},{new:true});
        if(!updateProduct || updateProduct.length===0)
        {
             return  res.status(404).json({
                status:404,
                message:"No product found"
            })
        }
        return res.status(200).json({
            status:200,
            message:"product Updated successfully",
            updateProduct:updateProduct
        })
    } catch (error) {
        res.status(500).json({
            status:500,
            message:error.message
        })
    }
}
const deleteProduct=async(req,res)=>{
    try {
        const id=req.params.id;
        const delProduct=await ProductModel.findByIdAndDelete(id);
        if(!deleteProduct || delProduct.length===0)
        {
           return res.status(404).json({
                status:404,
                message:"No product found"
            })
        }
        return res.status(200).json({
            status:200,
            message:"Product deleted successfully",
            delProduct:delProduct
        })
    } catch (error) {
        res.status(500).json({
            status:500,
            message:error.message
        })
    }
}

export {addProduct,getAllProducts,getProductByCategoryId,updateProduct,deleteProduct};

