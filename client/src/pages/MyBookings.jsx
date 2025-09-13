

import { useEffect, useState } from "react";
import Title from "../components/Title";
import { dummyMyBookingsData } from "../assets/assets";


const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchMyBookings = async () => {
    setBookings(dummyMyBookingsData);
  };

  useEffect(() => {
    fetchMyBookings();
  }, []);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl">
      <Title title="MyBookings" align="left" />
      <div>
        {bookings.map((booking, index) => (
          <div
            key={booking._id}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-gray-300 rounded-lg mt-5 first:mt-12 bg-white"
          >
            {/* Cycle image + info */}
            <div className="rounded-md overflow-hidden mb-3">
              <img
                src={booking.cycle.image}
                alt={booking.cycle.model}
                className="w-full h-auto aspect-video object-cover border"
              />
              <p className="text-gray-500 mt-2">
                {booking.cycle.category} - {booking.cycle.location}
              </p>
              <p className="text-lg font-medium mt-1">{booking.cycle.model}</p>
            </div>

            {/* Booking details */}
            <div className="md:col-span-2 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2">
                <p className="px-3 py-1.5 bg-gray-100 rounded">
                  Booking #{index + 1}
                </p>
                <p
                  className={`px-3 py-1 text-xs rounded-full ${
                    booking.status === "confirmed"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {booking.status}
                </p>
              </div>
              <p>
                <span className="font-medium">Pickup:</span>{" "}
                {new Date(booking.pickupDate).toLocaleDateString()}
              </p>
              <p>
                <span className="font-medium">Return:</span>{" "}
                {new Date(booking.returnDate).toLocaleDateString()}
              </p>
            </div>

            {/* Price */}
            <div className="flex flex-col items-end justify-center">
              <p className="text-lg font-semibold">${booking.price}</p>
              <p className="text-xs text-gray-400 mt-1">
                Created: {new Date(booking.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;




