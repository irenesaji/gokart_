import Image from "next/image";

// Toggle this to show/hide events
const SHOW_EVENTS = true;

// Types
type EventStatus = "upcoming" | "ongoing" | "completed";
type EventCategory = "Competition" | "Workshop" | "Social" | "Training" | "Special";

type Event = {
  id: string;
  name: string;
  status: EventStatus;
  category: EventCategory;
  date: string;
  time: string;
  duration: string;
  location: string;
  description: string;
  image: string;
  participants?: number;
  maxParticipants?: number;
  prize?: string;
  registrationDeadline?: string;
  highlights?: string[];
};

// Event Data
const eventsData: Event[] = [
  {
    id: "1",
    name: "VGO Championship 2025",
    status: "upcoming",
    category: "Competition",
    date: "December 15, 2025",
    time: "10:00 AM - 6:00 PM",
    duration: "Full Day",
    location: "VGO Racing Track, Main Arena",
    description: "The ultimate racing championship featuring professional racers competing for the grand prize. Experience high-speed action and intense competition.",
    image: "/gallery/gallery1.jpg",
    participants: 45,
    maxParticipants: 64,
    prize: "₹1,00,000",
    registrationDeadline: "December 10, 2025",
    highlights: [
      "Professional racing format",
      "Live timing and leaderboards",
      "Cash prizes for top 3",
      "Certificate for all participants"
    ]
  },
  {
    id: "2",
    name: "Friday Night Racing League",
    status: "ongoing",
    category: "Competition",
    date: "Every Friday",
    time: "8:00 PM - 11:00 PM",
    duration: "3 Hours",
    location: "VGO Racing Track",
    description: "Weekly competitive racing league. Compete against other racers for prizes and bragging rights! Points accumulate throughout the season.",
    image: "/gallery/gallery4.jpg",
    participants: 28,
    maxParticipants: 32,
    prize: "₹25,000 (Season Prize Pool)",
    highlights: [
      "Weekly competition format",
      "Season-long leaderboard",
      "Prizes for season champions",
      "Family-friendly environment"
    ]
  },
  {
    id: "3",
    name: "Kids Racing Camp",
    status: "upcoming",
    category: "Training",
    date: "December 20-30, 2025",
    time: "9:00 AM - 12:00 PM",
    duration: "10 Days",
    location: "VGO Training Facility",
    description: "A comprehensive 10-day program designed to teach kids racing fundamentals, safety protocols, and driving techniques in a fun environment.",
    image: "/gallery/gallery2.png",
    participants: 18,
    maxParticipants: 20,
    registrationDeadline: "December 15, 2025",
    highlights: [
      "Age group: 8-14 years",
      "Professional instructors",
      "Safety gear provided",
      "Certificate upon completion"
    ]
  },
  {
    id: "4",
    name: "Pro Drift Weekend",
    status: "upcoming",
    category: "Workshop",
    date: "December 28-29, 2025",
    time: "10:00 AM - 5:00 PM",
    duration: "2 Days",
    location: "VGO Drift Arena",
    description: "Watch professional drifters in action and learn advanced techniques from the best. Includes hands-on drift sessions with expert guidance.",
    image: "/gallery/gallery3.jpeg",
    participants: 32,
    maxParticipants: 40,
    prize: "Drift Champion Trophy",
    registrationDeadline: "December 25, 2025",
    highlights: [
      "Professional drift demonstrations",
      "One-on-one coaching sessions",
      "Drift competition for participants",
      "Special drift-spec karts"
    ]
  },
  {
    id: "5",
    name: "Corporate Team Building",
    status: "upcoming",
    category: "Special",
    date: "December 8, 2025",
    time: "2:00 PM - 7:00 PM",
    duration: "5 Hours",
    location: "VGO Racing Track - Private Area",
    description: "Exclusive corporate event featuring team races, relay competitions, and networking. Perfect for building team spirit and collaboration.",
    image: "/gallery/gallery6.jpg",
    participants: 50,
    maxParticipants: 60,
    highlights: [
      "Customized team challenges",
      "Catering included",
      "Professional photography",
      "Trophies for winning teams"
    ]
  },
  {
    id: "6",
    name: "Speed Test Challenge",
    status: "ongoing",
    category: "Competition",
    date: "Every Weekend",
    time: "2:00 PM - 6:00 PM",
    duration: "4 Hours",
    location: "VGO Time Attack Track",
    description: "Weekly time attack competition. Set your best lap time and compete on the leaderboard. Open to all skill levels.",
    image: "/gallery/gallery5.png",
    maxParticipants: 40,
    highlights: [
      "Open to all skill levels",
      "Real-time leaderboard",
      "Monthly prizes for top times",
      "Professional timing system"
    ]
  },
  {
    id: "7",
    name: "Kart Building Workshop",
    status: "upcoming",
    category: "Workshop",
    date: "January 5-6, 2026",
    time: "10:00 AM - 4:00 PM",
    duration: "2 Days",
    location: "VGO Workshop Garage",
    description: "Learn the mechanics of go-karts! Build, tune, and test your own kart with guidance from our expert mechanics.",
    image: "/gallery/gallery7.jpg",
    participants: 12,
    maxParticipants: 15,
    registrationDeadline: "December 30, 2025",
    highlights: [
      "Hands-on mechanical training",
      "Build your own practice kart",
      "Engine tuning basics",
      "Test drive your creation"
    ]
  },
  {
    id: "8",
    name: "New Year Racing Festival",
    status: "completed",
    category: "Special",
    date: "January 1, 2025",
    time: "12:00 PM - 10:00 PM",
    duration: "10 Hours",
    location: "VGO Racing Complex",
    description: "A spectacular new year celebration with racing events, entertainment, food stalls, and fireworks. It was our biggest event of the year!",
    image: "/gallery/gallery8.jpeg",
    participants: 150,
    maxParticipants: 150,
    prize: "Multiple Category Winners",
    highlights: [
      "Multiple race categories",
      "Live entertainment",
      "Food and beverages",
      "Fireworks display"
    ]
  },
  {
    id: "9",
    name: "Ladies Special Racing Day",
    status: "upcoming",
    category: "Special",
    date: "December 12, 2025",
    time: "11:00 AM - 5:00 PM",
    duration: "6 Hours",
    location: "VGO Racing Track",
    description: "Exclusive racing event for women racers. Compete, learn, and connect with fellow female racing enthusiasts.",
    image: "/gallery/gallery9.jpeg",
    participants: 22,
    maxParticipants: 30,
    prize: "₹15,000",
    registrationDeadline: "December 9, 2025",
    highlights: [
      "Women-only competition",
      "Professional coaching",
      "Networking opportunities",
      "Special prizes and awards"
    ]
  }
];

export default function EventsPage() {
  // Filter out completed events and get active events
  const activeEvents = eventsData.filter(e => e.status !== "completed");
  const upcomingCount = activeEvents.filter(e => e.status === "upcoming").length;
  const ongoingCount = activeEvents.filter(e => e.status === "ongoing").length;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-red-700/20 animate-pulse"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4 sm:mb-6">
              VGO Events
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto mb-4 px-4">
              Join us for thrilling racing competitions, workshops, and special events throughout the year
            </p>
            {SHOW_EVENTS && (
              <div className="flex justify-center gap-3 sm:gap-4 lg:gap-6 mt-6 sm:mt-8 flex-wrap px-4">
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 sm:px-6 py-2 sm:py-3">
                  <div className="text-2xl sm:text-3xl font-bold text-red-500">{upcomingCount}</div>
                  <div className="text-xs sm:text-sm text-gray-400">Upcoming Events</div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 sm:px-6 py-2 sm:py-3">
                  <div className="text-2xl sm:text-3xl font-bold text-green-500">{ongoingCount}</div>
                  <div className="text-xs sm:text-sm text-gray-400">Ongoing Events</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Events Grid or No Events Message */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {!SHOW_EVENTS ? (
            <div className="text-center py-16 sm:py-20 lg:py-32">
              <div className="text-6xl sm:text-7xl lg:text-8xl mb-6">🏁</div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-400 mb-4">
                No events at the moment
              </h2>
              <p className="text-base sm:text-lg text-gray-500 max-w-md mx-auto px-4">
                Check back soon for exciting upcoming racing events and competitions!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {activeEvents.map(event => (
              <div
                key={event.id}
                className="bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-[1.02] group"
              >
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      event.status === "ongoing" 
                        ? "bg-green-500/90 text-white" 
                        : event.status === "upcoming" 
                        ? "bg-blue-500/90 text-white" 
                        : "bg-gray-600/90 text-white"
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>

                {/* Event Details */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold mb-3 group-hover:text-red-500 transition-colors">
                    {event.name}
                  </h3>

                  <div className="space-y-2 mb-4 text-xs sm:text-sm text-gray-300">
                    <div className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">📅</span>
                      <div>
                        <div className="font-semibold">{event.date}</div>
                        <div className="text-gray-400">{event.time}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-red-500">📍</span>
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-red-500">⏱️</span>
                      <span>{event.duration}</span>
                    </div>
                    
                    {event.participants !== undefined && event.maxParticipants && (
                      <div className="flex items-start gap-2">
                        <span className="text-red-500">👥</span>
                        <span>{event.participants} / {event.maxParticipants} registered</span>
                      </div>
                    )}

                    {event.prize && (
                      <div className="flex items-start gap-2">
                        <span className="text-red-500">🏆</span>
                        <span className="font-semibold text-yellow-400">{event.prize}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-400 text-xs sm:text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Highlights */}
                  {event.highlights && event.highlights.length > 0 && (
                    <div className="mb-4">
                      <div className="text-xs font-semibold text-gray-400 mb-2">Highlights:</div>
                      <ul className="space-y-1">
                        {event.highlights.slice(0, 2).map((highlight, idx) => (
                          <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                            <span className="text-red-500 mt-0.5">✓</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Registration Deadline */}
                  {event.registrationDeadline && event.status === "upcoming" && (
                    <div className="p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <div className="text-xs text-yellow-400 font-semibold">
                        ⏰ Register by {event.registrationDeadline}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          )}
        </div>
      </section>
    </div>
  );
}

