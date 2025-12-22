import Ordermodel from "../models/Order.js";
import ProductModel from '../models/Product.js';
const addOrder=async(req,res)=>{
    try {
        const {userId,products,totalAmount}=req.body;
        const product=await ProductModel.findById(products[0].productId);
        console.log(product);
        if(!product)
        {
            return res.status(404).json({
                status:404,
                message:"product not found"
            })
        }
        if(product.stock===0)
        {
            return res.status(400).json({
              status:400,
              message:"product is UnAvaialble"
            })
        }
        if(product.stock<products[0].quantity)
        {
             return res.status(400).json({
                status:400,
                message:`${products[0].productName} has Only  ${product.stock} quantity Availabel`
             })
        }
        await ProductModel.findByIdAndUpdate(products[0].productId,{$inc:{stock:-products[0].quantity}})
        const createNewOrder= new Ordermodel({
        userId,
        products,
        totalAmount
        })
        await createNewOrder.save();
        return res.status(201).json({
            status:201,
            message:"ordered Confirmed",
            order:createNewOrder
        })

    } catch (error) {
       return res.status(500).json({
        status:500,
        message:error.message
       }) 
    }
}

const getAllOrdersOfUser=async(req,res)=>{
    try {
      const userId=req.params.userId;
      const getAllOrdersOfUser=await Ordermodel.find({userId});
      if(!getAllOrdersOfUser || getAllOrdersOfUser.length===0)
        {
            return res.status(404).json({
                status:404,
                message:"No user Order found"
            })
        }  
        return res.status(200).json({
            status:200,
            message:"feteched user all orders details",
            getAllOrdersOfUser:getAllOrdersOfUser
        })      
    } catch (error) {
        res.status(500).json({
            status:500,
            message:error.message
        })
    }
}
const updateOrderStatus=async(req,res)=>{
    try {
        const id=req.params.id;
    const {status}=req.body;
    const updateOrderStatus=await Ordermodel.findByIdAndUpdate(id,{status},{new:true});
    if(!updateOrderStatus)
    {
        return res.status(404).json({
            status:404,
            message:"user not found"
        })
    }
    return res.status(200).json({
        status:200,
        message:"order status changed",
        updateOrderStatus:updateOrderStatus
    })
        
    } catch (error) {
     res.status(500).json({
        status:500,
        message:error.message
     })   
    }

}
const getAllOrders = async (req, res) => {
    try {
      const page=parseInt(req.query.page)||1;
      const limit=6;
      const totalOrders=await Ordermodel.countDocuments();
      const totalPages=Math.ceil(totalOrders/limit);
      const nextPage=page<totalPages?page+1:null;
        const allOrders = await Ordermodel.find().skip((page-1)*limit).limit(limit);
        if (!allOrders) {
            return res.status(404).json({
                status: 404,
                message: 'orders not found'
            })
        }
        console.log(allOrders);
        res.status(200).json({
            status: 200,
            message: 'order fetched suceessfully',
            orders: allOrders,
            page,
            totalOrders,
            totalPages,
            nextPage

        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message
        })
    }
}
export {addOrder,getAllOrdersOfUser,updateOrderStatus,getAllOrders};