import dotenv from "dotenv";   // 🔥 ADD THIS
dotenv.config();              // 🔥 MAKE SURE THIS RUNS FIRST



import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";
// ✅ Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});




// ✅ Storage for Multer
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "products", // folder in Cloudinary
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage });

export default upload;


export const multerErrorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    console.error("Multer Error:", err);
    return res.status(400).json({ message: err.message });
  } else if (err) {
    console.error("Unknown Upload Error:", err);
    return res.status(500).json({ message: "Unknown upload error" });
  }
  next();
};

