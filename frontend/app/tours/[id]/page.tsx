"use client";

import { useParams, useRouter } from "next/navigation";
import { toursData, Tour, useBookings } from "../../booking/reserve/page";
import Image from "next/image";

export default function TourDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addBooking } = useBookings();

  const tour: Tour | undefined = toursData.find((t: Tour) => t.id.toString() === id);

  if (!tour) return <p className="text-center mt-10">Tour not found.</p>;

  const handleBooking = () => {
    addBooking({
      ...tour,
      status: "Pending",
      date: new Date().toLocaleDateString(),
      guests: 1,
    });
    alert(`Booking request sent: ${tour.title}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white p-4 md:p-8 flex justify-between items-center">
        <h2 className="text-green-500 text-2xl font-bold">Tour Details</h2>
      </header>

      {/* Tour Title */}
      <section className="text-center py-10 px-4">
        <h1 className="text-3xl font-bold mb-2">{tour.title}</h1>
        <span className="inline-block mt-3 bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm">
          Tour ID: #{tour.id}
        </span>
      </section>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-6 px-4 md:px-32 pb-10">
        <div className="bg-white p-6 rounded-xl shadow-md space-y-3">
          <h3 className="text-xl font-semibold mb-2">Tour Information</h3>
          <p>📍 Location: {tour.location}</p>
          <p>⏰ Duration: {tour.duration}</p>
          <p>👤 Guide: {tour.guide}</p>
          <p>Email Guide: {tour.emailguide}</p>
          <p>💰 Price: {tour.price} DZD</p>
          <p>⭐ Rating: {tour.rating}</p>
          <p>Description: {tour.desc}</p>

          <button
            onClick={handleBooking}
            className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Book Now
          </button>

          <button
            onClick={() => router.push("/booking")}
            className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            My Bookings
          </button>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold mb-2">Location</h3>
          <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-md">
            <Image
              src={tour.locationgps}
              alt={tour.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-auto text-center py-5 text-gray-500 text-sm">
        © 2024 Algeria Tours. All rights reserved.
      </footer>
    </div>
  );
}
