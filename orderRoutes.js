const express = require("express");
const router = express.Router();
const Order = require("../models/order");



// 🔥 PLACE ORDER
router.post("/", async (req, res) => {
  try {
    const { name, address, phone, items, paymentMethod } = req.body;

    if (!name || !address || !phone || !items || items.length === 0) {
      return res.status(400).json({
        error: "All fields are required (name, address, phone, items)"
      });
    }

    for (let item of items) {
      if (!item.foodItem || !item.quantity) {
        return res.status(400).json({
          error: "Each item must have foodItem and quantity"
        });
      }
    }

    const orderId = "QB" + Math.floor(100000 + Math.random() * 900000);
    const newOrder = new Order({
      orderId,
      name,
      address,
      phone,
      items,
      paymentMethod
    });

    await newOrder.save();
    console.log(newOrder);
    res.status(201).json({
  message: "Order placed successfully",
  orderId: newOrder.orderId
});
    
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Server error"
    });
  }
});


// 🔥 GET ORDERS
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.json(orders);

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


// 🔥 MARK COMPLETE + TIME TRACK
router.put("/:id", async (req, res) => {
  try {
    await Order.findByIdAndUpdate(req.params.id, {
      status: "Fulfilled",
      completedAt: new Date()
    });

    res.json({ message: "Order completed" });

  } catch (err) {
    res.status(500).json({ error: "Error updating status" });
  }
});

module.exports = router;