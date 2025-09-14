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
    <div className="min-h-screen bg-jetblack text-purewhite py-12 px-6 font-sans">
      <h1 className="text-4xl md:text-5xl font-racing text-rubyred text-center mb-12">
        Current Offers
      </h1>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {offersData.map((offer) => (
          <div
            key={offer.id}
            className="bg-jetblack border border-telegrey/30 rounded-2xl shadow-md p-6 flex flex-col items-start hover:border-rubyred hover:shadow-lg transition"
          >
            <h2 className="text-xl font-racing text-rubyred mb-3">
              {offer.title}
            </h2>
            <p className="text-telegrey text-sm leading-relaxed mb-4">
              {offer.description}
            </p>
            <span className="text-sm font-semibold font-sans text-purewhite bg-rubyred px-4 py-1 rounded-lg tracking-wide">
              Code: {offer.code}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
