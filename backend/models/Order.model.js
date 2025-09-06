import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  products: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
      quantity: { type: Number, required: true },
      seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true } // pulled from product
    }
  ],
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  amount: { type: Number, required: true },
  address: { type: String, required: true }, // delivery address
  status: { type: String, enum: ["Pending", "Preparing", "Dispatched", "Delivered"], default: "Pending" },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
