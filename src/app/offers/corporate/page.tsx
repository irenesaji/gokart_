"use client";

const offersData = [
  {
    id: 1,
    title: "Weekend Racing Deal",
    description:
      "Get 20% off on all weekend races. Offer valid till 31st August.",
    code: "WEEKEND20",
  },
  {
    id: 2,
    title: "Group Booking Discount",
    description: "Book for 4 or more people and get 1 free race pass.",
    code: "GROUPRACE",
  },
  {
    id: 3,
    title: "Student Special",
    description: "Flat 15% off for students with a valid ID card.",
    code: "STUDENT15",
  },
];

export default function Offers() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-6 font-sans">
      <h1 className="text-4xl md:text-5xl font-bold text-red-600 text-center mb-12">
        Current Offers
      </h1>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {offersData.map((offer) => (
          <div
            key={offer.id}
            className="bg-gray-800 border border-gray-700 rounded-2xl shadow-md p-6 flex flex-col items-start hover:border-red-600 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-bold text-red-600 mb-3">
              {offer.title}
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {offer.description}
            </p>
            <span className="text-sm font-semibold bg-red-600 text-white px-4 py-1 rounded-lg tracking-wide">
              Code: {offer.code}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
