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
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-6">
            Current Offers
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Check out our latest deals and special discounts for an exciting go-karting experience!
          </p>
        </div>
      </section>

      {/* Offers Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800/20 to-gray-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {offersData.map((offer) => (
              <div
                key={offer.id}
                className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700/50 shadow-md flex flex-col items-start hover:border-red-500/50 hover:shadow-lg transition-colors group"
              >
                <h2 className="text-2xl font-bold mb-3 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
                  {offer.title}
                </h2>
                <p className="text-gray-300 mb-4">{offer.description}</p>
                <span className="text-sm font-semibold text-white bg-red-500 px-4 py-1 rounded-lg tracking-wide">
                  Code: {offer.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
