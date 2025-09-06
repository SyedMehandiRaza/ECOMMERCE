// // import mongoose from "mongoose";

// // const orderSchema = new mongoose.Schema(
// //   {
// //     user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
// //     orderItems: [
// //       {
// //         product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
// //         name: String,
// //         qty: Number,
// //         price: Number,
// //         image: String,
// //       },
// //     ],
// //     shippingAddress: {
// //       address: String,
// //       city: String,
// //       state: String,
// //       country: String,
// //       pincode: String,
// //     },
// //     totalPrice: { type: Number, required: true },
// //     paymentInfo: {
// //       orderId: String,
// //       paymentId: String,
// //       signature: String,
// //     },
// //     status: { type: String, default: "Pending" }, // Pending, Paid, Shipped, Delivered, Returned
// //   },
// //   { timestamps: true }
// // );

// // const Order = mongoose.model("Order", orderSchema);
// // export default Order;


// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: false,   // make false if you don’t have auth yet
//   },
//   orderItems: [
//     {
//       product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
//       qty: { type: Number, required: true },
//     },
//   ],
//   totalPrice: { type: Number, required: true },
//   paymentId: { type: String },
//   razorpayOrderId: { type: String },
//   status: { type: String, default: "Pending" },
// }, { timestamps: true });

// export default mongoose.model("Order", orderSchema);
