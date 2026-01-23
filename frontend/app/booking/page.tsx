"use client";

import { useRouter } from "next/navigation";
import { useBookings } from "./reserve/page";
import Image from "next/image";

export default function MyBookings() {
  const router = useRouter();
  const { bookings } = useBookings();

  const renderActions = (status: string, id: number) => {
    const bookingId = id.toString();

    switch (status) {
      case "Pending":
        return (
          <button
            onClick={() => router.push(`/booking/cancel/${bookingId}`)}
            className="w-[15vw] bg-white text-red-600 font-bold px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition"
          >
            Cancel
          </button>
        );

      case "Accepted":
      case "Confirmed":
        return (
          <>
            <button
              onClick={() =>
                router.push(`/booking/confirmed/${bookingId}`)
              }
              className="w-[15vw] bg-white text-green-600 font-bold px-4 py-2 rounded-lg hover:bg-green-600 hover:text-white transition"
            >
              View Booking
            </button>

            <button
              onClick={() =>
                router.push(`/booking/cancel/${bookingId}`)
              }
              className="w-[15vw] bg-white text-red-600 font-bold px-4 py-2 rounded-lg hover:bg-red-600 hover:text-white transition"
            >
              Cancel
            </button>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <div className="w-[90vw] h-[90vh]">
        <h1 className="text-green-600 text-2xl font-semibold mb-4">
          My Booking Requests
        </h1>

        <div className="w-[90vw] p-2 flex flex-col gap-2">
          {bookings.length === 0 && (
            <p className="text-gray-500">No bookings yet</p>
          )}

          {bookings.map((b) => (
            <div
              key={b.id}
              className="w-[85vw] bg-green-200 p-5 flex gap-4"
            >
              <Image
                src={b.image}
                alt={b.title}
                width={120}
                height={80}
                className="rounded-lg object-cover"
              />

              <div className="flex flex-col">
                <span
                  className={`inline-block px-3 py-1 rounded-md mb-2 text-sm font-normal
                    ${
                      b.status === "Pending"
                        ? "bg-yellow-300 text-black"
                        : b.status === "Accepted"
                        ? "bg-green-500 text-white"
                        : "bg-red-500 text-white"
                    }
                  `}
                >
                  {b.status.toUpperCase()}
                </span>

                <h3 className="font-semibold">{b.title}</h3>
                <p>📅 {b.date}</p>
                <p>👤 Guide: {b.guide}</p>
                {b.guests && <p>👥 {b.guests} Guests</p>}

                <div className="flex gap-3 mt-3">
                  {renderActions(b.status, b.id)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
