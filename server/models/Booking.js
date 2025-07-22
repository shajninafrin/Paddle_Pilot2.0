import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  starting_location: {
    type: String,
    required: true,
    default: "Jatrabari"
  },
  date: {
    type: Date,
    required: true
  },
  booked_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // refers to the User model
    required: true
  },
  ispaid: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
