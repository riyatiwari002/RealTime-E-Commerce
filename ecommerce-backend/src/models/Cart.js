import mongoose from "mongoose";

const CartSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,  
    default: 1
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "products",
    required: true    
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true     
  },
  cartImage: {
    type: String,
   require:true
  },
}, { timestamps: true });

const CartModel=mongoose.model("carts", CartSchema);
export default CartModel;
