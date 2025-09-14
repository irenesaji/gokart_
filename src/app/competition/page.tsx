"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Types for competitions and winners
type Winner = {
  id: string;
  name: string;
  year: string;
  time: string;
  category: string;
  avatar: string;
};

type Competition = {
  id: string;
  name: string;
  status: "upcoming" | "ongoing" | "completed";
  date: string;
  participants: number;
  prize: string;
  category: "Amateur" | "Professional" | "Junior";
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

// Upcoming competitions
const upcomingCompetitions: Competition[] = [
  {
    id: "1",
    name: "VGO Championship 2025",
    status: "upcoming",
    date: "October 15, 2025",
    participants: 64,
    prize: "₹1,00,000",
    category: "Professional"
  },
  {
    id: "2",
    name: "Amateur Sprint Series",
    status: "ongoing",
    date: "September 28, 2025",
    participants: 32,
    prize: "₹25,000",
    category: "Amateur"
  },
  {
    id: "3",
    name: "Junior Karting Cup",
    status: "upcoming",
    date: "November 5, 2025",
    participants: 24,
    prize: "₹15,000",
    category: "Junior"
  }
];

export default function CompetitionPage() {
  const [activeTab, setActiveTab] = useState("rules");

  const tabs = [
    { id: "rules", name: "Competition Rules", icon: "📋" },
    { id: "safety", name: "Safety Protocols", icon: "🛡️" },
    { id: "categories", name: "Categories", icon: "🏆" },
    { id: "hall-of-fame", name: "Hall of Fame", icon: "👑" }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
              VGO Racing Competition
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience the thrill of competitive go-karting with professional-grade rules, safety standards, and exciting prizes
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Competitions */}
      <section className="py-16 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-8 text-center">
            Upcoming Competitions
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingCompetitions.map(comp => (
              <div key={comp.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-red-500/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    comp.status === "ongoing" ? "bg-green-500/20 text-green-400" :
                    comp.status === "upcoming" ? "bg-blue-500/20 text-blue-400" :
                    "bg-gray-500/20 text-gray-400"
                  }`}>
                    {comp.status.toUpperCase()}
                  </span>
                  <span className="text-sm text-gray-400">{comp.category}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{comp.name}</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>📅 {comp.date}</p>
                  <p>👥 {comp.participants} participants</p>
                  <p>💰 Prize Pool: {comp.prize}</p>
                </div>
                <Link href="/book" className="mt-4 inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-lg font-semibold hover:scale-[1.02] transition-all duration-300">
                  Register Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content with Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 bg-gray-800/30 p-2 rounded-xl">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-red-500 text-white"
                  : "text-gray-300 hover:bg-gray-700/50"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "rules" && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
                Competition Rules & Regulations
              </h2>
              <p className="text-xl text-gray-300">Professional standards for fair and competitive racing</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Race Format */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">🏁 Race Format</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Qualifying:</strong> 3 timed laps to determine grid position</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Race Distance:</strong> 15 laps for Amateur, 20 laps for Professional</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Time Limit:</strong> Maximum 30 minutes per race</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Grid Size:</strong> Maximum 12 karts per race</span>
                  </li>
                </ul>
              </div>

              {/* Scoring System */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">📊 Scoring System</h3>
                <div className="grid grid-cols-2 gap-4 text-gray-300">
                  <div className="space-y-2">
                    <p><strong>1st Place:</strong> 25 points</p>
                    <p><strong>2nd Place:</strong> 18 points</p>
                    <p><strong>3rd Place:</strong> 15 points</p>
                    <p><strong>4th Place:</strong> 12 points</p>
                    <p><strong>5th Place:</strong> 10 points</p>
                    <p><strong>6th Place:</strong> 8 points</p>
                  </div>
                  <div className="space-y-2">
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
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">⚙️ Technical Regulations</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Kart Specifications:</strong> Standard VGO Racing karts only</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Weight Limit:</strong> Minimum combined weight of 160kg (driver + kart)</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Tire Pressure:</strong> Set by officials before each session</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Fuel:</strong> Standard VGO Racing fuel mixture</span>
                  </li>
                </ul>
              </div>

              {/* Penalties */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">⚠️ Penalties</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Track Limits:</strong> 5-second penalty for exceeding track limits</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Unsafe Driving:</strong> 10-second to disqualification</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>False Start:</strong> 5-second penalty</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Blocking:</strong> 5-second penalty or position swap</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "safety" && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
                Safety First - Our Priority
              </h2>
              <p className="text-xl text-gray-300">Comprehensive safety protocols ensure a secure racing environment</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Mandatory Safety Equipment */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">🛡️ Mandatory Safety Equipment</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Helmet:</strong> FIA-approved helmets provided by VGO Racing</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Racing Suit:</strong> Fire-resistant suits mandatory for all races</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Gloves:</strong> Professional racing gloves required</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Closed Shoes:</strong> Proper racing shoes or sneakers only</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Neck Brace:</strong> Recommended for professional category</span>
                  </li>
                </ul>
              </div>

              {/* Track Safety */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">🛣️ Track Safety Features</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Barrier Systems:</strong> TechPro barriers at all critical points</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Medical Team:</strong> On-site medical personnel during all events</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Safety Car:</strong> Available for immediate deployment</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Flag System:</strong> Professional marshaling with flag signals</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Fire Safety:</strong> Fire extinguishers positioned throughout track</span>
                  </li>
                </ul>
              </div>

              {/* Pre-Race Safety Brief */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">📋 Pre-Race Safety Brief</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Mandatory Attendance:</strong> All drivers must attend safety briefing</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Track Walkthrough:</strong> Guided tour of track layout and safety features</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Emergency Procedures:</strong> Clear instructions for incident response</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Flag Signals:</strong> Explanation of all racing flags and meanings</span>
                  </li>
                </ul>
              </div>

              {/* Health Requirements */}
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                <h3 className="text-2xl font-bold mb-4 text-red-400">🏥 Health Requirements</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Age Limit:</strong> Minimum 8 years for Junior, 16+ for Amateur/Professional</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Medical Declaration:</strong> Health declaration form required</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Physical Fitness:</strong> Basic fitness assessment for professional category</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="text-red-500 mt-1">•</span>
                    <span><strong>Insurance:</strong> Racing insurance coverage provided by VGO</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "categories" && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
                Competition Categories
              </h2>
              <p className="text-xl text-gray-300">Choose your level and compete with drivers of similar experience</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Junior Category */}
              <div className="bg-gradient-to-b from-blue-500/10 to-gray-800/50 rounded-xl p-8 border border-blue-500/30">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🏎️</span>
                  </div>
                  <h3 className="text-2xl font-bold text-blue-400">Junior Category</h3>
                  <p className="text-gray-300 mt-2">Ages 8-15</p>
                </div>
                <ul className="space-y-3 text-gray-300">
                  <li>• Restricted speed karts</li>
                  <li>• 10-lap races</li>
                  <li>• Enhanced safety protocols</li>
                  <li>• Parent/guardian consent required</li>
                  <li>• Focus on skill development</li>
                  <li>• Monthly championships</li>
                </ul>
                <div className="mt-6 p-4 bg-blue-500/10 rounded-lg">
                  <p className="text-blue-400 font-semibold">Prize Pool: ₹15,000</p>
                </div>
              </div>

              {/* Amateur Category */}
              <div className="bg-gradient-to-b from-green-500/10 to-gray-800/50 rounded-xl p-8 border border-green-500/30">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🏁</span>
                  </div>
                  <h3 className="text-2xl font-bold text-green-400">Amateur Category</h3>
                  <p className="text-gray-300 mt-2">Ages 16+ (Beginner to Intermediate)</p>
                </div>
                <ul className="space-y-3 text-gray-300">
                  <li>• Standard speed karts</li>
                  <li>• 15-lap races</li>
                  <li>• Basic racing experience required</li>
                  <li>• Coaching sessions available</li>
                  <li>• Competitive racing environment</li>
                  <li>• Quarterly championships</li>
                </ul>
                <div className="mt-6 p-4 bg-green-500/10 rounded-lg">
                  <p className="text-green-400 font-semibold">Prize Pool: ₹25,000</p>
                </div>
              </div>

              {/* Professional Category */}
              <div className="bg-gradient-to-b from-red-500/10 to-gray-800/50 rounded-xl p-8 border border-red-500/30">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🏆</span>
                  </div>
                  <h3 className="text-2xl font-bold text-red-400">Professional Category</h3>
                  <p className="text-gray-300 mt-2">Ages 18+ (Advanced)</p>
                </div>
                <ul className="space-y-3 text-gray-300">
                  <li>• High-performance karts</li>
                  <li>• 20-lap races</li>
                  <li>• Racing license required</li>
                  <li>• Professional timing systems</li>
                  <li>• Live streaming coverage</li>
                  <li>• Annual championship series</li>
                </ul>
                <div className="mt-6 p-4 bg-red-500/10 rounded-lg">
                  <p className="text-red-400 font-semibold">Prize Pool: ₹1,00,000</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "hall-of-fame" && (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
                Hall of Fame
              </h2>
              <p className="text-xl text-gray-300">Celebrating our champions and record holders</p>
            </div>

            {/* Current Record Holders */}
            <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700/50 mb-8">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6">🏆 Current Track Records</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-700/50 rounded-lg">
                  <h4 className="text-lg font-semibold text-red-400">Professional</h4>
                  <p className="text-2xl font-bold text-white">1:41.89</p>
                  <p className="text-gray-300">Arjun Kapoor (2023)</p>
                </div>
                <div className="text-center p-4 bg-gray-700/50 rounded-lg">
                  <h4 className="text-lg font-semibold text-green-400">Amateur</h4>
                  <p className="text-2xl font-bold text-white">1:44.12</p>
                  <p className="text-gray-300">Priya Patel (2024)</p>
                </div>
                <div className="text-center p-4 bg-gray-700/50 rounded-lg">
                  <h4 className="text-lg font-semibold text-blue-400">Junior</h4>
                  <p className="text-2xl font-bold text-white">1:46.55</p>
                  <p className="text-gray-300">Neha Gupta (2023)</p>
                </div>
              </div>
            </div>

            {/* Winners Gallery */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hallOfFameWinners.map(winner => (
                <div key={winner.id} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300">
                  <div className="flex items-center space-x-4 mb-4">
                    <Image
                      src={winner.avatar}
                      alt={winner.name}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-white">{winner.name}</h4>
                      <p className="text-yellow-400 font-semibold">Champion {winner.year}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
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
            <div className="bg-gray-800/50 rounded-xl p-8 border border-gray-700/50">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6">📊 Championship Statistics</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">147</p>
                  <p className="text-gray-400">Total Races</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">89</p>
                  <p className="text-gray-400">Different Winners</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">1,247</p>
                  <p className="text-gray-400">Total Participants</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">₹15L</p>
                  <p className="text-gray-400">Total Prizes Awarded</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-red-900/20 to-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-4">
            Ready to Compete?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join the next VGO Racing competition and experience the thrill of professional go-karting
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg">
              Register for Competition
            </Link>
            <Link href="/contact" className="bg-gray-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-600 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
