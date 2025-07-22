import Booking from "../models/Booking.js";
import Cycle from "../models/Cycle.js"; // Assuming cycles are tracked
import mongoose from "mongoose";

// Create Booking
export const createBooking = async (req, res) => {
    try {
        const { starting_location, date, cycleId } = req.body;
        const userId = req.user._id;

        const existingBooking = await Booking.findOne({ date, cycle: cycleId });
        if (existingBooking) {
            return res.status(400).json({ success: false, message: "Cycle already booked on this date" });
        }

        const booking = await Booking.create({
            starting_location,
            date,
            cycle: cycleId,
            booked_by: userId,
            ispaid: false,
        });

        res.status(201).json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin Deletes Booking (assuming req.user.role === 'owner')
export const deleteBookingByAdmin = async (req, res) => {
    try {
        if (req.user.role !== 'owner') {
            return res.status(403).json({ success: false, message: "Only admins can delete bookings" });
        }

        const booking = await Booking.findByIdAndDelete(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        res.json({ success: true, message: "Booking deleted by admin" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// User Deletes Their Booking
export const deleteBookingByUser = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        if (booking.booked_by.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: "Unauthorized" });
        }

        const bookingDate = new Date(booking.date);
        const now = new Date();
        const oneDayBefore = new Date(bookingDate);
        oneDayBefore.setDate(bookingDate.getDate() - 1);

        if (booking.ispaid || now > oneDayBefore) {
            return res.status(400).json({ success: false, message: "Cannot cancel booking now" });
        }

        await Booking.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Booking deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Bookings for a Single Day
export const getBookingsByDate = async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({ success: false, message: "Date query is required" });
        }

        const bookings = await Booking.find({ date });
        res.json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
