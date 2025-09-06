// // models/Customer.js
// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const customerSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },

//   // Store multiple addresses (optional)
//   addresses: [
//     {
//       street: String,
//       city: String,
//       state: String,
//       postalCode: String,
//       country: String,
//       isDefault: { type: Boolean, default: false },
//     }
//   ],

//   orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
//   purchases: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
// }, { timestamps: true });

// hash password before saving
// customerSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// export default mongoose.model("Customer", customerSchema);



// models/Customer.js
import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    role: { type: String, default: "customer" }, // 👈 auto assigned role

    // Store multiple addresses (optional)
    addresses: [
      {
        street: String,
        city: String,
        state: String,
        postalCode: String,
        country: String,
        isDefault: { type: Boolean, default: false },
      },
    ],

    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
    purchases: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  },
  { timestamps: true }
);

const Customer = mongoose.model("Customer", customerSchema);
export default Customer;
