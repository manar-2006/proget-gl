"use client";

import { useRouter, useParams } from "next/navigation";
import { useBookings } from "../../reserve/page";
import { useState } from "react";


export default function CancelBooking() {
  const router = useRouter();
  const params = useParams();
  const { cancelBooking } = useBookings();

  const bookingId = Number(params.id);
  const [selectedReason, setSelectedReason] = useState<string>("");

  const handleConfirm = () => {
    if (!selectedReason) {
      alert("Please select a reason for cancellation.");
      return;
    }
    cancelBooking(bookingId, selectedReason);
    router.push("/booking");
  };

  const handleKeep = () => {
    router.back();
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center">
            
      
      <div className="h-[40vh] w-[30vw] bg-green-200 p-[50px]">
        <h2 className="text-2xl font-bold text-center mb-3 text-black">
          Cancel Booking Request
        </h2>

        <p className="text-center text-gray-600 mb-6 text-sm">
          This action cannot be undone.
        </p>

        <div className="flex flex-col mb-6">
          {[
            "Change of plans",
            "Found another tour",
            "Personal reasons",
            "Other",
          ].map((reason) => (
            <label
              key={reason}
              className="font-thin mb-3 text-black flex items-center gap-2"
            >
              <input
                type="radio"
                name="reason"
                value={reason}
                checked={selectedReason === reason}
                onChange={(e) => setSelectedReason(e.target.value)}
              />
              {reason}
            </label>
          ))}
        </div>

        <div className="flex gap-3 mb-5 max-[480px]:flex-col">
          <button
            onClick={handleConfirm}
            className="flex-1 py-3 rounded-md text-sm font-semibold bg-red-700 text-white hover:bg-white hover:text-red-700 transition"
          >
            Confirm Cancellation
          </button>

          <button
            onClick={handleKeep}
            className="flex-1 py-3 rounded-md text-sm font-semibold bg-emerald-500 text-white hover:bg-white hover:text-emerald-500 transition"
          >
            Keep Booking
          </button>
        </div>
      </div>
    </div>
  );
}
