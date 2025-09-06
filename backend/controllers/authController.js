// import User from "../models/User.js";
// import generateToken from "../utils/generateToken.js";
// import { z } from "zod";

// // ✅ Validation with Zod
// const registerSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Invalid email"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
//   role: z.enum(["admin", "sub-admin", "seller"]).optional(),
// });

// // ✅ REGISTER (Admin will create sub-admin/seller, or self register seller)
// export const registerUser = async (req, res) => {
//   try {
//     const parsedData = registerSchema.parse(req.body);
//     const { name, email, password, role } = parsedData;

//     // ✅ Check if user exists
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // ✅ Create user
//     const user = await User.create({
//       name,
//       email,
//       password,
//       role: role || "seller",
//     });

//     res.status(201).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       token: generateToken(user._id, user.role),
//     });
//   } catch (error) {
//     res.status(400).json({ message: error.errors ? error.errors : error.message });
//   }
// };

// // ✅ LOGIN
// export const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // ✅ Find user
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "Invalid email or password" });
//     }

//     // ✅ Check password
//     const isMatch = await user.matchPassword(password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid email or password" });
//     }

//     res.status(200).json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       token: generateToken(user._id, user.role),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };




import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import bcrypt from "bcryptjs";
import { z } from "zod";

// ✅ Validation with Zod
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "sub-admin", "seller"]).optional(),
});



// ✅ LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    
    
    // ✅ Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email " });
    }

    // ✅ Compare password using bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid  password" });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
