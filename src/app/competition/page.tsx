"use client";

import Image from "next/image";

// Types for winners
type Winner = {
  id: string;
  name: string;
  year: string;
  time: string;
  category: string;
  avatar: string;
};

// Dummy data for winners
const hallOfFameWinners: Winner[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    year: "2024",
    time: "1:42.38",
    category: "Professional",
    avatar: "/racers/pfp1.png"
  },
  {
    id: "2",
    name: "Priya Patel",
    year: "2024",
    time: "1:44.12",
    category: "Amateur",
    avatar: "/racers/pfp2.png"
  },
  {
    id: "3",
    name: "Arjun Kapoor",
    year: "2023",
    time: "1:41.89",
    category: "Professional",
    avatar: "/racers/pfp3.png"
  },
  {
    id: "4",
    name: "Neha Gupta",
    year: "2023",
    time: "1:46.55",
    category: "Junior",
    avatar: "/racers/pfp4.png"
  },
  {
    id: "5",
    name: "Vikram Singh",
    year: "2022",
    time: "1:43.76",
    category: "Professional",
    avatar: "/racers/pfp5.png"
  }
];

export default function CompetitionPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      
      {/* Competition Rules Section */}
      <section className="relative py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-3 sm:mb-4">
              Competition Rules
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {/* Race Format */}
            <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-red-400">🏁 Race Format</h3>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-300">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Qualifying:</strong> 3 timed laps to determine grid position</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Race Distance:</strong> 15 laps for Amateur, 20 laps for Professional</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Time Limit:</strong> Maximum 30 minutes per race</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Grid Size:</strong> Maximum 12 karts per race</span>
                </li>
              </ul>
            </div>

            {/* Scoring System */}
            <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-red-400">📊 Scoring System</h3>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 text-sm sm:text-base text-gray-300">
                <div className="space-y-1.5 sm:space-y-2">
                  <p><strong>1st Place:</strong> 25 points</p>
                  <p><strong>2nd Place:</strong> 18 points</p>
                  <p><strong>3rd Place:</strong> 15 points</p>
                  <p><strong>4th Place:</strong> 12 points</p>
                  <p><strong>5th Place:</strong> 10 points</p>
                  <p><strong>6th Place:</strong> 8 points</p>
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <p><strong>7th Place:</strong> 6 points</p>
                  <p><strong>8th Place:</strong> 4 points</p>
                  <p><strong>9th Place:</strong> 2 points</p>
                  <p><strong>10th Place:</strong> 1 point</p>
                  <p><strong>Fastest Lap:</strong> +1 point</p>
                  <p><strong>Pole Position:</strong> +1 point</p>
                </div>
              </div>
            </div>

            {/* Technical Regulations */}
            <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-red-400">⚙️ Technical Regulations</h3>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-300">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Kart Specifications:</strong> Standard VGO Racing karts only</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Weight Limit:</strong> Minimum combined weight of 160kg (driver + kart)</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Tire Pressure:</strong> Set by officials before each session</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Fuel:</strong> Standard VGO Racing fuel mixture</span>
                </li>
              </ul>
            </div>

            {/* Penalties */}
            <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-red-400">⚠️ Penalties</h3>
              <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-300">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Track Limits:</strong> 5-second penalty for exceeding track limits</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Unsafe Driving:</strong> 10-second to disqualification</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>False Start:</strong> 5-second penalty</span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <span className="text-red-500 mt-1">•</span>
                  <span><strong>Blocking:</strong> 5-second penalty or position swap</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hall of Fame Section */}
      <section className="relative py-12 sm:py-16 bg-gray-800/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-3 sm:mb-4">
              Hall of Fame
            </h2>
            <p className="text-base sm:text-lg text-gray-400">Celebrating our champions and record holders</p>
          </div>

          {/* Current Record Holders */}
          <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 mb-8 sm:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-4 sm:mb-6 text-center">🏆 Track Records</h3>
            <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="text-center p-4 sm:p-6 bg-black/40 rounded-xl border border-red-500/20">
                <h4 className="text-base sm:text-lg font-semibold text-red-400 mb-1 sm:mb-2">Professional</h4>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">1:41.89</p>
                <p className="text-sm sm:text-base text-gray-300">Arjun Kapoor</p>
                <p className="text-xs sm:text-sm text-gray-500">2023</p>
              </div>
              <div className="text-center p-4 sm:p-6 bg-black/40 rounded-xl border border-red-500/20">
                <h4 className="text-base sm:text-lg font-semibold text-green-400 mb-1 sm:mb-2">Amateur</h4>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">1:44.12</p>
                <p className="text-sm sm:text-base text-gray-300">Priya Patel</p>
                <p className="text-xs sm:text-sm text-gray-500">2024</p>
              </div>
              <div className="text-center p-4 sm:p-6 bg-black/40 rounded-xl border border-red-500/20">
                <h4 className="text-base sm:text-lg font-semibold text-blue-400 mb-1 sm:mb-2">Junior</h4>
                <p className="text-2xl sm:text-3xl font-bold text-white mb-1">1:46.55</p>
                <p className="text-sm sm:text-base text-gray-300">Neha Gupta</p>
                <p className="text-xs sm:text-sm text-gray-500">2023</p>
              </div>
            </div>
          </div>

          {/* Winners Gallery */}
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6 text-center">Championship Winners</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {hallOfFameWinners.map(winner => (
              <div key={winner.id} className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-5 sm:p-6 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">
                <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                  <Image
                    src={winner.avatar}
                    alt={winner.name}
                    width={60}
                    height={60}
                    className="rounded-full border-2 border-red-500/50 w-12 h-12 sm:w-15 sm:h-15"
                  />
                  <div>
                    <h4 className="text-base sm:text-lg font-bold text-white">{winner.name}</h4>
                    <p className="text-sm sm:text-base text-yellow-400 font-semibold">Champion {winner.year}</p>
                  </div>
                </div>
                <div className="space-y-1.5 sm:space-y-2 text-sm sm:text-base">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Best Time:</span>
                    <span className="text-white font-semibold">{winner.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Category:</span>
                    <span className={`font-semibold ${
                      winner.category === "Professional" ? "text-red-400" :
                      winner.category === "Amateur" ? "text-green-400" :
                      "text-blue-400"
                    }`}>
                      {winner.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievement Statistics */}
          <div className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300">
            <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-4 sm:mb-6 text-center">📊 Championship Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">147</p>
                <p className="text-sm sm:text-base text-gray-400">Total Races</p>
              </div>
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">89</p>
                <p className="text-sm sm:text-base text-gray-400">Different Winners</p>
              </div>
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">1,247</p>
                <p className="text-sm sm:text-base text-gray-400">Total Participants</p>
              </div>
              <div className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-white mb-1 sm:mb-2">₹15L</p>
                <p className="text-sm sm:text-base text-gray-400">Prizes Awarded</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
