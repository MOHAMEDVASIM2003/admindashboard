const express = require('express');
const router = express.Router();
const Order = require('../Model/Orderdetail');

// GET /saleschart/data
// Returns chart data (daily totals) and recent deals
router.get('/data', async (req, res) => {
  try {
    const allOrders = await Order.find().sort({ createdAt: 1 });

    // Group by date → sum amounts for chart
    const dateMap = {};
    allOrders.forEach(order => {
      const key = order.date || 'Unknown';
      if (!dateMap[key]) dateMap[key] = 0;
      dateMap[key] += order.amount || 0;
    });

    const chartData = Object.entries(dateMap).map(([name, value]) => ({ name, value }));

    // Last 6 orders for deals table
    const dealsData = await Order.find().sort({ createdAt: -1 }).limit(6);

    res.status(200).json({ chartData, dealsData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
