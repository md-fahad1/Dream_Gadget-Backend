const bcrypt = require("bcryptjs");
const userModel = require("../../models/usermodel");

async function userSignUpController(req, res) {
  try {
    const { email, password, name, profilePic } = req.body;

    // Validate required fields
    if (!email) throw new Error("Please provide email");
    if (!password) throw new Error("Please provide password");
    if (!name) throw new Error("Please provide name");
    if (!profilePic) throw new Error("Please provide profile picture");

    // Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      throw new Error("User already exists with this email");
    }

    // Hash password (async version is better)
    const hashPassword = await bcrypt.hash(password, 10);

    const payload = {
      name,
      email,
      password: hashPassword,
      profilePic,
      role: "GENERAL",
    };

    const newUser = new userModel(payload);
    const savedUser = await newUser.save();

    res.status(201).json({
      data: {
        _id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        profilePic: savedUser.profilePic,
        role: savedUser.role,
        phone: savedUser.phone,
        address: savedUser.address,
      },
      success: true,
      error: false,
      message: "User registered successfully",
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || "Something went wrong",
      error: true,
      success: false,
    });
  }
}

module.exports = userSignUpController;
