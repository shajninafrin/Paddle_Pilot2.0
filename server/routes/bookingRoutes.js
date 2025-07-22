import express from "express";
import {
    createBooking,
    deleteBookingByAdmin,
    deleteBookingByUser,
    getBookingsByDate,
} from "../controllers/bookingController.js";

import authMiddleware from "../middleware/auth.js"; // You need to implement this
const router = express.Router();

// Routes
router.post("/",createBooking);
router.delete("/admin/:id",deleteBookingByAdmin);
router.delete("/user/:id",deleteBookingByUser);
router.get("/", getBookingsByDate);

export default router;
