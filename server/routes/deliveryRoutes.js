
import express from "express";
import { randomUUID } from "crypto";

const router = express.Router();

// Temporary in-memory storage for testing
const schedules = [];

// Create a delivery schedule
router.post("/schedule", (req, res) => {
  try {
    const { duration, deliveryDays, products } = req.body;

    if (!duration || !Array.isArray(deliveryDays) || !Array.isArray(products)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery schedule data",
      });
    }

    if (
      deliveryDays.length === 0 ||
      deliveryDays.some(
        (day) => !Number.isInteger(day) || day < 1 || day > duration
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select valid delivery days",
      });
    }

    const scheduleId = randomUUID();

    const deliveries = deliveryDays.map((day) => ({
      deliveryId: randomUUID(),
      day,
      status: "Scheduled",
      products: products.filter((product) =>
        Array.isArray(product.deliveryDays)
          ? product.deliveryDays.includes(day)
          : true
      ),
    }));

    const schedule = {
      scheduleId,
      duration,
      deliveries,
      createdAt: new Date().toISOString(),
    };

    schedules.push(schedule);

    res.status(201).json({
      success: true,
      message: "Delivery schedule created successfully",
      schedule,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not create delivery schedule",
    });
  }
});

// Get a delivery schedule
router.get("/:scheduleId", (req, res) => {
  const schedule = schedules.find(
    (item) => item.scheduleId === req.params.scheduleId
  );

  if (!schedule) {
    return res.status(404).json({
      success: false,
      message: "Schedule not found",
    });
  }

  res.json({
    success: true,
    schedule,
  });
});

export default router;
