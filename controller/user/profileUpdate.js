const userModel = require("../../models/usermodel");


async function updateProfileController(req, res) {
  try {
    const sessionUser = req.userId; // coming from your auth middleware (JWT decoded)
    console.log("sessionUser",sessionUser)
    const { name, profilePic, phone, address } = req.body;

    // build payload only with provided fields
    const payload = {
      ...(name && { name }),
      ...(profilePic && { profilePic }),
      ...(phone && { phone }),
      ...(address && { address }),
    };

    const updatedUser = await userModel.findByIdAndUpdate(
      sessionUser,
      { $set: payload },
      { new: true } // return updated user
    ).select("-password"); // never send password

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        error: true,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      error: false,
      message: "Profile updated successfully",
      data: updatedUser,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: true,
      message: err.message || "Something went wrong while updating profile",
    });
  }
}

module.exports = updateProfileController;
