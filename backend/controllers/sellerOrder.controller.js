// controllers/sellerOrderController.js
import Order from "../models/Order.model.js";
import Product from "../models/Product.model.js";
import mongoose from "mongoose";

export const getOrdersForSeller = async (req, res) => {
  try {
    const sellerId = req.user._id;
    console.log("Fetching orders for seller:", sellerId);

    // Fetch all orders
    const allOrders = await Order.find().populate("products.product").populate("customer");
    console.log("Total Orders Fetched:", allOrders.length);

    const filteredOrders = [];

    for (const order of allOrders) {
      const matchingProducts = order.products.filter((item) => {
        const productSellerId = item.product?.seller?._id?.toString();
        return productSellerId === sellerId.toString();
      });

      if (matchingProducts.length > 0) {
        filteredOrders.push({
          _id: order._id,
          customer: order.customer,
          products: matchingProducts,
          createdAt: order.createdAt,
        });
      }
    }

    console.log("Filtered Orders Count:", filteredOrders.length);
    res.status(200).json(filteredOrders);

  } catch (err) {
    console.error("Error in getOrdersForSeller:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};




// PATCH update status for a specific product in an order
export const updateProductOrderStatus = async (req, res) => {
  try {
    const { orderId, productId, newStatus } = req.body;
    const sellerId = req.user._id;

    // Check if the product belongs to this seller
    const product = await Product.findOne({ _id: productId, seller: sellerId });
    if (!product) return res.status(403).json({ message: "Unauthorized access to this product" });

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const productItem = order.products.find(
      (item) => item.product.toString() === productId
    );

    if (!productItem) return res.status(404).json({ message: "Product not found in order" });

    productItem.status = newStatus;

    if (newStatus === "delivered") {
      productItem.deliveredAt = new Date();
    }

    await order.save();

    res.status(200).json({ message: "Product status updated", order });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ message: "Server error" });
  }
};
