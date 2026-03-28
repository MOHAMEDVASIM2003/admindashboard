const express = require('express');
const router = express.Router();
const User = require('../Model/Userdetail');
const Order = require('../Model/Orderdetail');

// GET /dashboard/stats
router.get('/stats', async (req, res) => {
  try {
    const [totalUsers, totalOrders, totalPending, salesAgg] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ status: 'pending' }),
      Order.aggregate([
        { $match: { status: 'completed' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]),
    ]);

    const totalSales = salesAgg.length > 0 ? salesAgg[0].total : 0;

    res.status(200).json({
      totalUsers,
      totalOrders,
      totalPending,
      totalSales: `$${totalSales.toLocaleString()}`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
