// import Order from "../models/orderModel.js";
import Product from "../models/Product.model.js";
import razorpay from "../config/razorpay.js";
import crypto from "crypto";
import Order from "../models/Order.model.js";
import Customer from "../models/Customer.model.js";



// ✅ Create new order (customer must be logged in)

// Create Order (Customer must be logged in)
// export const createOrder = async (req, res) => {
//   try {
//     if (!req.user) {
//       return res.status(401).json({ message: "Please login first" });
//     }

//     const { products, address, paymentId, orderId } = req.body;

//     if (!products || products.length === 0) {
//       return res.status(400).json({ message: "No products in order" });
//     }

//     if (!address) {
//       return res.status(400).json({ message: "Delivery address required" });
//     }

//     let totalAmount = 0;

//     for (let item of products) {
//       const product = await Product.findById(item.product);
//       if (!product) {
//         return res.status(404).json({ message: "Product not found" });
//       }
//       if (product.quantity < item.quantity) {
//         return res.status(400).json({ message: `Not enough stock for ${product.title}` });
//       }

//       totalAmount += product.price * item.quantity;

//       // reduce stock
//       product.quantity -= item.quantity;
//       await product.save();
//     }

//         const order = await Order.create({
//       customer: req.user.id,
//       products,
//       address,
//       amount: totalAmount, // 👈 match schema
//     });


//     // ✅ include paymentId & orderId in response if needed
//     res.status(201).json({ success: true, order, paymentId, orderId });
//   } catch (err) {
//     console.error("❌ Error creating order:", err);
//     res.status(500).json({ message: "Error creating order", error: err.message });
//   }
// };
export const createOrder = async (req, res) => {
  try {
    const { products, address } = req.body;

    if (!products || products.length === 0)
      return res.status(400).json({ message: "No products provided" });
    if (!address)
      return res.status(400).json({ message: "Address is required" });

    // Fetch product details including price and seller
    const productsWithDetails = await Promise.all(
      products.map(async (item) => {
        const product = await Product.findById(item.product);
        if (!product) throw new Error(`Product not found: ${item.product}`);

        return {
          product: product._id,
          quantity: item.quantity,
          seller: product.seller,
          price: product.price,
        };
      })
    );

    // Calculate total amount
    const amount = productsWithDetails.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );

    // Create order
    const order = await Order.create({
      products: productsWithDetails.map(({ product, quantity, seller }) => ({
        product,
        quantity,
        seller,
      })),
      customer: req.user._id,
      amount,
      address,
    });

    // Populate product and seller info for frontend
    const populatedOrder = await Order.findById(order._id)
      .populate({
        path: "products.product",
        select: "title price imageUrl",
      })
      .populate({
        path: "products.seller",
        select: "name email",
      })
      .populate({
        path: "customer",
        select: "name email",
      });

    res.status(201).json(populatedOrder);
  } catch (error) {
    console.error("❌ Error creating order:", error);
    res.status(500).json({ message: error.message });
  }
};






// ✅ Verify Payment & Update Order Status


export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      const order = await Order.findById(orderId);
      order.paymentInfo.paymentId = razorpay_payment_id;
      order.paymentInfo.signature = razorpay_signature;
      order.status = "Paid";
      await order.save();

      res.status(200).json({ success: true, message: "Payment Verified & Order Updated" });
    } else {
      res.status(400).json({ success: false, message: "Invalid Payment Signature" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ✅ Fetch all orders of a customer
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate("orderItems.product");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// ✅ Admin – Fetch all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user").populate("orderItems.product");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
