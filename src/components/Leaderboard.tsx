'use client'

import { useState } from 'react'
import Image from 'next/image'
import Modal from '@/components/Modal'

interface Racer {
  position: number
  name: string
  pfp: string
  score: number
  isYou?: boolean
}

interface LeaderboardProps {
  racers: Racer[]
  title?: string
  showViewAll?: boolean
}

export default function Leaderboard({
  racers,
  title = 'Top Racers',
  showViewAll = true,
}: LeaderboardProps) {
  const [modalOpen, setModalOpen] = useState(false)

  // Dummy full leaderboard
  const fullRacers = Array.from({ length: 30 }, (_, i) => ({
    position: i + 1,
    name: `Racer ${i + 1}`,
    pfp: `/racers/pfp${(i % 5) + 1}.png`,
    score: 50 - i,
  }))

  const renderRacerRow = (racer: Racer) => (
    <div
      key={racer.position}
      className={`grid grid-cols-12 gap-4 p-4 items-center hover:bg-red-500/10 transition-colors ${
        racer.isYou ? 'bg-red-500/20 border-l-4 border-red-500' : ''
      }`}
    >
      <div className="col-span-1 text-center">
        <span
          className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
            racer.position === 1 
              ? 'bg-yellow-500 text-black font-bold' 
              : racer.position === 2 
              ? 'bg-gray-400 text-black font-bold'
              : racer.position === 3
              ? 'bg-amber-700 text-white font-bold'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          {racer.position}
        </span>
      </div>

      <div className="col-span-8 flex items-center space-x-4">
        <div className="relative w-10 h-10">
          <Image
            src={racer.pfp}
            alt={racer.name}
            fill
            sizes="40px"
            className="rounded-full object-cover border-2 border-red-500/50"
          />
        </div>
        <div>
          <p className="font-medium text-white">{racer.name}</p>
          {racer.isYou && (
            <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-semibold">You</span>
          )}
        </div>
      </div>

      <div className="col-span-3 text-center text-white font-mono text-lg font-semibold">
        {racer.score}
      </div>
    </div>
  )

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
          {title}
        </h2>

        <div
          className="bg-gradient-to-br from-black to-red-500/40 backdrop-blur rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 border border-red-500/30"
        >
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-gradient-to-r from-black to-red-500/40 backdrop-blur text-white font-bold border-b border-red-500/30">
            <div className="col-span-1 text-center">#</div>
            <div className="col-span-8">Driver</div>
            <div className="col-span-3 text-center">Score</div>
          </div>

          {/* Top 5 */}
          <div className="divide-y divide-red-500/20">
            {racers.map(renderRacerRow)}
          </div>

          {/* View All Button */}
          {showViewAll && (
            <div className="p-0 text-center border-t border-red-500/30">
              <button
                onClick={() => setModalOpen(true)}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white w-full py-4 rounded-none font-semibold transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/40"
              >
                View Full Leaderboard
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Full Leaderboard Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Full Leaderboard">
        <div className="divide-y divide-red-500/20">
          {fullRacers.map(renderRacerRow)}
        </div>
      </Modal>
    </section>
  )
}
