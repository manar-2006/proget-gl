"use client";

import { useParams } from "next/navigation";
import { useBookings } from "../../reserve/page";
import Image from "next/image";



export default function BookingConfirmedPage() {
  const { id } = useParams();
  const { bookings } = useBookings();

  const booking = bookings.find((b) => b.id.toString() === id);

  if (!booking)
    return (
      <p className="text-center mt-20 text-gray-500">
        Booking not found.
      </p>
    );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-['Inter']">
    
      {/* Header */}
      <header className="bg-white px-8 py-4 flex justify-between items-center">
        <h2 className="text-green-500 text-xl font-semibold">
          AlgeriaTours
        </h2>
      </header>

      {/* Confirmation */}
      <section className="text-center py-10 px-5">
        <div className="w-[70px] h-[70px] bg-green-500 text-white rounded-full mx-auto mb-4 text-4xl flex items-center justify-center">
          ✓
        </div>

        <h1 className="text-2xl font-semibold mb-2">
          Booking Confirmed!
        </h1>

        <p className="text-gray-600">
          Your booking has been successfully confirmed.
        </p>

        <span className="inline-block mt-3 bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm">
          Booking ID: #{booking.id}
        </span>
      </section>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6 px-8 pb-10">
        {/* Card */}
        <div className="bg-white p-5 rounded-[14px] shadow-[0_6px_18px_rgba(0,0,0,0.06)]">
          <h3 className="text-lg font-semibold mb-3">
            Tour Details
          </h3>

          <p>📍 Location: {booking.location}</p>
          <p>📅 Date: {booking.date}</p>
          <p>⏰ Duration: {booking.duration}</p>
          <p>👤 Guide: {booking.guide}</p>
          <p>📧 Email guide: {booking.emailguide}</p>
          {booking.guests && <p>👥 Guests: {booking.guests}</p>}
          <p>💰 Price: ${booking.price}</p>
          <p>⭐ Rating: {booking.rating}</p>
          <p>Desc: {booking.desc}</p>
        </div>

        {/* Location */}
        <div className="bg-white p-5 rounded-[14px] shadow-[0_6px_18px_rgba(0,0,0,0.06)]">
          <h3 className="text-lg font-semibold mb-3">
            Location
          </h3>
        <Image
         src={booking.locationgps}
          alt={booking.title}
         width={500}
         height={300}
         className="w-full rounded-lg"
         priority
        />

        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto text-center py-5 text-sm text-gray-500">
        © 2024 Algeria Tours. All rights reserved.
      </footer>
    </div>
  );
}

