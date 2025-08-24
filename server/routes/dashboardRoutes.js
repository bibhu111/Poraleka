const express = require('express');
const router = express.Router();
const Buy = require('../models/Buy');

// GET /api/dashboard/summary
router.get('/summary', async (req, res) => {
  try {
    // Count total courses sold
    const totalCoursesSold = await Buy.countDocuments();

    // Calculate total revenue
    const buys = await Buy.find();
    const totalRevenue = buys.reduce((sum, buy) => sum + (buy.amount || 0), 0);

    res.json({
      success: true,
      totalCoursesSold,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;