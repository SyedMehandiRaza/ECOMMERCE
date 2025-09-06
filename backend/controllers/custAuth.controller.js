import Customer from "../models/Customer.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Generate JWT
// const generateToken = (id) => {
//   return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
// };
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email }, // 👈 include role here
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// @desc    Customer Signup
// @route   POST /api/customers/signup


// controllers/customerController.js

export const signupCustomer = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Customer.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const customer = await Customer.create({
      name,
      email,
      password: hashedPassword,
      role: "customer", // 👈 force set as customer
    });

    res.status(201).json({
      _id: customer._id,
      name: customer.name,
      email: customer.email,
      role: customer.role, // 👈 return role too
      token: generateToken(customer),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};





// export const signupCustomer = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const existing = await Customer.findOne({ email });
//     if (existing) {
//       return res.status(400).json({ message: "Email already registered" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const customer = await Customer.create({
//       name,
//       email,
//       password: hashedPassword,
//     });

//     res.status(201).json({
//       _id: customer._id,
//       name: customer.name,
//       email: customer.email,
//       address: customer.address,
//       token: generateToken(customer._id),
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// @desc    Customer Login
// @route   POST /api/customers/login
export const loginCustomer = async (req, res) => {
  try {
    const { email, password } = req.body;

    const customer = await Customer.findOne({ email });
    if (!customer) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    // console.log("Entered:", password);
// console.log("Stored:", customer.password);

// console.log("Compare result:", await bcrypt.compare(password, customer.password));

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials Password" });
    }

    res.json({
      _id: customer._id,
      name: customer.name,
      email: customer.email,
      address: customer.address,
      role: customer.role, // 👈 return role too
      token: generateToken(customer),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update Address after login
// @route   PUT /api/customers/address
export const updateAddress = async (req, res) => {
  try {
    const { address } = req.body;
    const customer = await Customer.findById(req.user.id);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    customer.address = address;
    await customer.save();

    res.json({ message: "Address updated successfully", address: customer.address });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
