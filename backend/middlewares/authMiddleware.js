import jwt from "jsonwebtoken";
import User from "../models/User.js";
// import jwt from "jsonwebtoken";
import Customer from "../models/Customer.model.js";

export const protectCustomer = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await Customer.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

// ✅ Verify JWT and attach user to req
// export const protect = async (req, res, next) => {
//   let token;

//   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
//     try {
//       token = req.headers.authorization.split(" ")[1];

//       // ✅ Decode token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // ✅ Attach user to request (without password)
//       req.user = await User.findById(decoded.id).select("-password");

//       if (!req.user) {
//         return res.status(401).json({ message: "Not authorized, user not found" });
//       }

//       next();
//     } catch (error) {
//       return res.status(401).json({ message: "Not authorized, token failed" });
//     }
//   }

//   if (!token) {
//     return res.status(401).json({ message: "Not authorized, no token provided" });
//   }
// };




// export const protect = async (req, res, next) => {
//   let token;

//   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
//     try {
//       token = req.headers.authorization.split(" ")[1];

//       // 🔹 Decode token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // 🔹 First try to find in User schema
//       let user = await User.findById(decoded.id).select("-password");

//       // 🔹 If not found, try Customer schema
//       if (!user) {
//         user = await Customer.findById(decoded.id).select("-password");
//       }

//       if (!user) {
//         return res.status(401).json({ message: "Not authorized, user not found" });
//       }

//       req.user = user; // attach found user OR customer
//       next();
//     } catch (error) {
//       return res.status(401).json({ message: "Not authorized, token failed" });
//     }
//   }

//   if (!token) {
//     return res.status(401).json({ message: "Not authorized, no token provided" });
//   }
// };

export const protect = async (req, res, next) => {
  let token;

  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Try User first
      let user = await User.findById(decoded.id).select("-password");

      // Then Customer
      if (!user) {
        user = await Customer.findById(decoded.id).select("-password");
      }

      if (!user) {
        return res.status(401).json({ message: "Not authorized, user not found" });
      }

      req.user = user;
      return next();
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token provided" });
    }
  } catch (error) {
    console.error("Token verification failed:", error);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};


// ✅ Restrict route by roles
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied. Your role is not allowed." });
    }
    next();
  };
};


import mongoose from "mongoose";

 export const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  next();
};
// export default validateObjectId;


const authenticateSeller = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Access token missing" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "seller") {
      return res.status(403).json({ message: "Access denied. Not a seller" });
    }

    req.user = user; // Attach user to request
    next();
  } catch (err) {
    console.error("Seller Auth Error:", err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export { authenticateSeller };
