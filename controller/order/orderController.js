const addToCartModel = require("../../models/cartProduct");
const orderModel = require("../../models/orderModel");


// 📌 Place Order (Cash on Delivery)
const placeOrder = async (req, res) => {
  try {
    const { userId, shippingAddress } = req.body;
    console.log("userid",userId)

    // get all items from user's cart
    const cartItems = await addToCartModel.find({ userId }).populate("productId");

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    // prepare order items
    const orderItems = cartItems.map((item) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.sellingPrice || item.productId.price,
    }));

    // calculate total amount
    const totalAmount = orderItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    // create new order
    const newOrder = new orderModel({
      userId,
      items: orderItems,
      shippingAddress,
      paymentMethod: "Cash on Delivery",
      totalAmount,
    });

    await newOrder.save();

    // clear cart after placing order
    await addToCartModel.deleteMany({ userId });

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};
// 📌 Update Order Status (Admin)
const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    const validStatuses = ["Processing", "Shipped", "Delivered", "Cancelled"];
    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ success: false, message: "Invalid order status" });
    }

    const updatedOrder = await orderModel.findByIdAndUpdate(
      orderId,
      { orderStatus },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update order status", error: error.message });
  }
};



// 📌 Admin - Get All Orders with User + Product Details
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("userId", "name email role")
      .populate("items.productId", "productName brandName price sellingPrice");

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch orders", error: error.message });
  }
};
const getUserOrders = async (req, res) => {
  try {
    const userId = req.params.userId; // get from route param
    const orders = await orderModel
      .find({ userId })
      .populate("items.productId", "productName brandName price sellingPrice");

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch orders", error: error.message });
  }
};

module.exports = {
  placeOrder,
  getAllOrders,
  getUserOrders,
  updateOrderStatus,
};
