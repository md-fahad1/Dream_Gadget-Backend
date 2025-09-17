// const mongoose = require("mongoose");

// const userSchema = new mongooseSchema(
//   {
//     name: String,
//     email: {
//       type: String,
//       unique: true,
//       required: true,
//     },
//     password: String,
//     profilePic: String,
//   },
//   {
//     timestsamps: true,
//   }
// );

// const userModel = mongoose.model("user", userSchema);
// module.exports = userModel;
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    profilePic: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "GENERAL",
    },
    phone: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;

