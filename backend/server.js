
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/product.routes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import categoryRoutes from "./routes/category.route.js"
import sellerOrderRoutes from "./routes/sellerOrder.routes.js";
import custAuthRoutes from "./routes/custRoutte.route.js";

connectDB();


const app = express();
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/catalog", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/seller/orders", sellerOrderRoutes);

// Customer routes
app.use("/api/customers", custAuthRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  // console.log(`🚀 Server running on port ${PORT}`);
});
