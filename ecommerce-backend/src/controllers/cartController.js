import CartModel from "../models/Cart.js";
import ProductModel from "../models/Product.js";

const addToCart = async (req, res) => {
  try {
    const { name, description, price, quantity, productId, userId, cartImage } =
      req.body;
    const existingProduct=await ProductModel.findById(productId);
    if(!existingProduct)
    {
      return res.status(404).json({
        status:404,
        message:"product not found"
      })
    }

    const existingItem = await CartModel.findOne({ productId, userId });
    if (existingItem) {
      if(existingProduct.stock<existingItem.quantity+1)
      {
          return res.status(400).json({
            status:400,
            message:"Not Enough Stock To Add Items"
            
          })
      }

      existingItem.quantity += quantity;
      existingItem.price = existingItem.quantity * price;
      await existingItem.save();

      return res.status(200).json({
        status: 200,
        message: "cart updated successfully",
        updatedCart: existingItem,
      });
    }
    
    const newCart = new CartModel({
      name,
      description,
      price,
      quantity,
      productId,
      userId,
      cartImage,
    });

    await newCart.save();

    return res.status(201).json({
      status: 201,
      message: "cart added successfully",
      addToCart: newCart,
    });
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getCartByUserId = async (req, res) => {
  try {

    const userId = req.params.id;
    if(req.user.id!==userId)
    {
      return res.status(403).json({
        status:403,
        message:"UnAuthorised access"
      })
    }
    // if (!userId) {
    //   return res.status(404).json({
    //     status: 404,
    //     message: "user id not found",
    //   });
    // }
    const getCartByUserId = await CartModel.find({ userId });
    if (getCartByUserId) {
      return res.status(200).json({
        status: 200,
        message: "fetched cart by user id",
        getCartByUserId: getCartByUserId,
      });
    }
  } catch (error) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const removeCartItem = async (req, res) => {
  try {
    const cartId = req.params.id;
    const existingItem = await CartModel.findById(cartId);
    if (!existingItem) {
      return res.status(404).json({
        status: 404,
        message: "item not found",
      });
    }
    const perItemPrice = existingItem.price / existingItem.quantity;
    if (existingItem.quantity > 1) {
      existingItem.quantity -= 1;
      existingItem.price = existingItem.quantity * perItemPrice;
      await existingItem.save();
      return res.status(200).json({
        status: 200,
        message: "item quantity and price reduced",
        removedItem: existingItem,
      });
    } else {
      await CartModel.findByIdAndDelete(cartId);
      return res.status(200).json({
        status: 200,
        message: "item removed successfully",
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};
const removeOrderItem=async(req,res)=>{
  try {
    const cartId=req.params.cartId;
  const existingCart=await CartModel.findByIdAndDelete(cartId);
  if(!existingCart)
  {
    return res.status(400).json({
      status:400,
      message:"cart id is not found"
    })
  }
  return res.status(200).json({
    status:200,
    message:"cart removed successfully"
  })
  } catch (error) {
     return res.status(500).json({
    status:500,
    message:error.message
  })
  }
  
}
const clearCart=async(req,res)=>{
  try {
    const {userId}=req.params;
    if(!userId)
    {
     return res.status(404).json({
        status:4004,
        message:"user id not found"
      })
    }
    const userCart=await CartModel.find({userId});
    if(!userCart)
    {
      return res.status(404).json({
        status:404,
        message:"user cart not found"
      })
    }
    await CartModel.deleteMany({userId});
    return res.status(200).json({
      status:200,
      message:"cart deleted successfully"
    })

  } catch (error) {
    return res.status(500)
 .json({
  status:500,
  message:error.message
 }) }
}
export { addToCart, getCartByUserId, removeCartItem,removeOrderItem,clearCart};
