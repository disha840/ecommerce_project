
const User = require("../models/userModel");
const Order = require("../models/orderModal");
const Product = require("../models/productModel");
const Store = require("../models/storeModel");
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalOrders,
      totalProducts,
      totalStores,
      recentOrders,
    ] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments({ isDeleted: false }),
      Product.countDocuments(),
      Store.countDocuments(),

      Order.find({ isDeleted: false })
        .populate("user", "firstName lastName")
        .populate("store", "name")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalOrders,
        totalProducts,
        totalStores,
      },
      recentOrders,
    });
  } catch (error) {
    console.log("Dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard stats",
    });
  }
};
module.exports=getDashboardStats