"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useBookings } from "../booking/reserve/page";
import Image from "next/image";

export type Tour = {
  id: number;
  title: string;
  location: string;
  duration: string;
  price: number;
  rating: number;
  guide: string;
  emailguide: string;
  locationgps: string;
  image: string;
  desc: string;
};

const toursData: Tour[] = [
  { id: 1, title: "Casbah Historical Walk", location: "Algiers", duration: "half-day", price: 3500, rating: 4.9, image: "/images/casbah.jpg", guide: "rayane", emailguide:"rayane@gmail.com", desc:"cccccccccccccccccccc", locationgps:"/image/gps.jpg" },
  { id: 2, title: "Sahara Adventure Trek", location: "Djanet", duration: "multi-day", price: 45000, rating: 4.5, image: "/images/sahara.jpg", guide: "mohamad", emailguide:"mohamed@gmail.com", desc:"bbbbbbbbbbbbbbbbbbb", locationgps:"/image/gps.jpg" },
  { id: 3, title: "Msila Tour", location: "M'Sila", duration: "one-day", price: 10000, rating: 4.2, image: "/images/msila.jpg", guide: "ahmad", emailguide:"ahmed@gmail.com", desc:"aaaaaaaaaaaaaaaaaaaa", locationgps:"/image/gps.jpg" },
];

const algerianStates = [
  "Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar",
  "Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Algiers",
  "Djelfa","Jijel","Sétif","Saïda","Skikda","Sidi Bel Abbès","Annaba","Guelma",
  "Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla","Oran","El Bayadh",
  "Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued",
  "Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent","Ghardaïa",
  "Relizane","Timimoun","Bordj Badji Mokhtar","Ouled Djellal","Béni Abbès","In Salah",
  "In Guezzam","Touggourt","Djanet","El M'Ghair","El Meniaa"
];

export default function ExploreTours() {
  const router = useRouter();
  const { addBooking } = useBookings();

  const [selectedState, setSelectedState] = useState("");
  const [filterGuide, setFilterGuide] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<string[]>([]);
  const [filteredTours, setFilteredTours] = useState<Tour[]>(toursData);

  const handleDurationChange = (value: string) => {
    setSelectedDuration(prev =>
      prev.includes(value) ? prev.filter(d => d !== value) : [...prev, value]
    );
  };

  const applyFilters = () => {
    let result = toursData;

    if (selectedState) result = result.filter(t => t.location === selectedState);
    if (maxPrice !== null) result = result.filter(t => t.price <= maxPrice);
    if (selectedDuration.length > 0) result = result.filter(t => selectedDuration.includes(t.duration));
    if (filterGuide.trim()) result = result.filter(t =>
      t.guide.toLowerCase().includes(filterGuide.toLowerCase())
    );

    setFilteredTours(result);
  };

  return (
    <div className="flex p-5 bg-green-50">
      {/* Filters */}
      <aside className="w-[300px] bg-white p-5 rounded-xl font-normal">
        <h1 className="text-4xl font-bold text-black mb-4">Filters</h1>

        <h2 className="mt-4 text-green-500 text-2xl font-bold">Location</h2>
        <select
          className="w-full mt-1 h-[25px]"
          value={selectedState}
          onChange={e => setSelectedState(e.target.value)}
        >
          <option value="">All Wilayas</option>
          {algerianStates.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>

        <h2 className="mt-4 text-green-500 text-2xl font-bold">Guide Name</h2>
        <input
          className="w-full mt-1 h-[25px]"
          type="text"
          placeholder="Enter guide name"
          value={filterGuide}
          onChange={e => setFilterGuide(e.target.value)}
        />

        <h2 className="mt-4 text-green-500 text-2xl font-bold">Max Price</h2>
        <input
          className="w-full mt-1 h-[25px]"
          type="number"
          placeholder="Enter max price"
          value={maxPrice ?? ""}
          onChange={e => setMaxPrice(e.target.value ? Number(e.target.value) : null)}
        />

        <h2 className="mt-4 text-green-500 text-2xl font-bold">Duration</h2>
        <div className="grid gap-0">
          {["multi-day","one-day","half-day"].map(d => (
            <label key={d} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedDuration.includes(d)}
                onChange={() => handleDurationChange(d)}
              />
              {d.replace("-", " ")}
            </label>
          ))}
        </div>

        <button
          onClick={applyFilters}
          className="mt-5 w-full py-2 bg-green-500 text-white text-xl rounded-lg"
        >
          Apply Filters
        </button>
      </aside>

      {/* Tours */}
      <main className="flex-1 ml-6">
        <h1 className="text-4xl font-bold mb-4">Explore Tours in Algeria</h1>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
          {filteredTours.length === 0 && <p>No tours found</p>}

          {filteredTours.map(tour => (
            <div key={tour.id} className="bg-green-200 p-4 rounded-[14px] relative">
              <Image
                src={tour.image}
                alt={tour.title}
                width={400}
                height={250}
                className="w-full rounded-lg"
              />

              <span className="mt-2 inline-block px-2 py-1 rounded-md text-[15px] font-extrabold">
                {tour.guide}
              </span>

              <h3 className="font-semibold">{tour.title}</h3>
              <p>{tour.location} • {tour.duration}</p>

              <div className="flex justify-between mt-2">
                <span>{tour.price} DZD</span>
                <span>⭐ {tour.rating}</span>
              </div>

              <button
                onClick={() => router.push(`/tours/${tour.id}`)}
                className="mt-3 w-1/2 py-2 bg-green-500 text-white rounded-lg"
              >
                Details
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => router.push("/booking")}
            className="w-1/3 py-2 bg-green-500 text-white text-xl rounded-lg"
          >
            My Bookings
          </button>
        </div>
      </main>
    </div>
  );
}
