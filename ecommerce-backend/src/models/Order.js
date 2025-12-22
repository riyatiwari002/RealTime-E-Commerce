import mongoose from 'mongoose';

const OrderSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
    },
    products:[
        {
            productId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"products",
                required:true,
            },
            quantity:{
                type:Number,
                required:true,
                min:1,
            },
            price:{
                type:Number,
                required:true,
            },
            productImage:{
                type:String,
            },
            productDescription:{
                type:String
            },
            productName:{
                type:String
            }
        }
    ],
    totalAmount:{
        type:Number,
        required:true,
    },
    status:{
        type:String,
        enum:["Pending","Shiped","Delivered","Cancelled"],
        default:"Pending",
    },


},{timestamps:true})

OrderSchema.pre("save",async function(next){
    try {
        if(!this.userId || !this.products || !this.totalAmount)
        {
            const error=new Error("All feilds are required");
            return next(error);
        }
        next();
    } catch (error) {
        return next(error);
    }
})

const Ordermodel=mongoose.model("orders",OrderSchema);
export default Ordermodel;