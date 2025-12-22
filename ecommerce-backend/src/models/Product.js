import mongoose from "mongoose";

const ProductSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,

    },
    price:{
        type:Number,
        required:true,

    },
    stock:{
        type:Number,

    },
    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"categories",
        // required:true,
    },
    image:{
        type:String,
    },


},{timestamps:true})

ProductSchema.pre("save",async function(next){
    try {
        if(!this.name || !this.description || !this.price || !this.stock|| !this.categoryId|| !this.image )
        {
            const error=new Error("All fields are required");
            return next(error);
        }
        // const existingProduct=await mongoose.models.products.findOne({
        //     name:this.name,
        // })
        // if(existingProduct)
        // {
        //     const error=new Error("Product not found");
        //     return next(error);
        // }
        next();
    } catch (error) {
        return next(error);
    }
})
const ProductModel=mongoose.model("products",ProductSchema);
export default ProductModel;