'use client'

import Link from 'next/link'

export default function PricingSection() {
  return (
    <section className="space-y-8 py-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">Pricing Packages</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-0 max-w-6xl mx-auto">
        {/* Basic Package */}
        <PricingCard
          title="10 Laps"
          price="₹700"
          description="Perfect for beginners"
        />

        {/* Popular Package */}
        <PricingCard
          title="20 Laps"
          price="₹1200"
          description="Great for regular racers"
          savings="Save ₹200"
          badge="POPULAR"
        />

        {/* Premium Package */}
        <PricingCard
          title="30 Laps"
          price="₹1600"
          description="For the ultimate experience"
          savings="Save ₹500"
        />

        {/* Group Package */}
        <PricingCard
          title="Group Package"
          price="₹500"
          priceSuffix="/person"
          description="4+ people, 10 laps each"
        />
      </div>

      <p className="text-center text-muted-foreground mt-8">
        * All packages include safety gear and a brief training session
      </p>
    </section>
  )
}

type PricingCardProps = {
  title: string
  price: string
  description: string
  savings?: string
  badge?: string
  priceSuffix?: string
}

function PricingCard({
  title,
  price,
  priceSuffix,
  description,
  savings,
  badge,
}: PricingCardProps) {
  return (
    <div
      className="min-h-[260px] border border-red-500/30 rounded-xl overflow-hidden shadow-xl
      transition-all duration-300 flex flex-col h-full relative
      w-full max-w-sm mx-auto"
    >
      {badge && (
        <div className="absolute top-0 right-0 text-xs font-bold px-2 py-1 rounded-bl text-blue-50 border-l border-b border-red-500/50 bg-gradient-to-br from-black to-red-500/60">
          {badge}
        </div>
      )}

      <div className="border-b border-red-500 bg-gradient-to-b from-black to-red-500/60 backdrop-blur p-4 text-center">
        <h3 className="text-white font-bold text-lg sm:text-xl">{title}</h3>
      </div>

      <div className="p-6 flex flex-col flex-1 bg-gradient-to-t from-black to-red-500/50 backdrop-blur">
        <div className="flex flex-col justify-between flex-1 text-center">
          <div className="space-y-2">
            <p className="text-4xl font-bold text-white">
              {price}
              {priceSuffix && <span className="text-lg">{priceSuffix}</span>}
            </p>
            {savings && <p className="text-sm text-green-400 font-semibold">{savings}</p>}
          </div>

          {/* Spacer to align descriptions */}
          <div className="flex-1" />

          <p className="text-gray-200 mb-2">{description}</p>
        </div>
      </div>
    </div>
  )
}

