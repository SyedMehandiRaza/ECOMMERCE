import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { z } from "zod";

import generateToken from "../utils/generateToken.js";

const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["sub-admin", "seller"]),
});

export const createUser = async (req, res) => {
  try {
    const parsedData = createUserSchema.parse(req.body);
    const { name, email, password, role } = parsedData;

    // ✅ Sub-Admin cannot create another Sub-Admin
    if (req.user.role === "sub-admin" && role === "sub-admin") {
      return res.status(403).json({ message: "Sub-admin cannot create another sub-admin" });
    }

    // ✅ Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      message: `${role} created successfully`,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
