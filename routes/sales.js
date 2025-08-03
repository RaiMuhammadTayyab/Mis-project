const express = require('express');
const router = express.Router();
const Sale = require('../models/sale');

router.post('/', async (req, res) => {
  try {
    const sale = new Sale(req.body);
    await sale.save();
    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ error });
  }
});

router.get("/monthly-report", async (req, res) => {
  try {
    const sales = await Sale.find();

    const reportMap = {};

    sales.forEach((sale) => {
      const dateObj = new Date(sale.date);
      const date = dateObj.toLocaleDateString(); // e.g., "8/2/2025"
      const time = dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); // e.g., "10:30 AM"

      if (!reportMap[date]) {
        reportMap[date] = {};
      }

      if (!reportMap[date][time]) {
        reportMap[date][time] = { profit: 0, items: 0 };
      }

      sale.items.forEach((item) => {
        const itemProfit = (item.price - item.cost) * item.quantity;
        reportMap[date][time].profit += itemProfit;
        reportMap[date][time].items += item.quantity;
      });
    });

    // Convert to array format
    const reportArray = Object.entries(reportMap).map(([date, timeMap]) => ({
      date,
      times: Object.entries(timeMap).map(([time, values]) => ({
        time,
        ...values,
      })),
    }));

    res.json(reportArray);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to generate grouped report." });
  }
});



module.exports = router;

