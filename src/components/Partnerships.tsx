'use client'
import Image from "next/image";
import { useEffect, useState } from 'react'

export default function Partnerships() {
  const [radius, setRadius] = useState(150);
  const [circleSize, setCircleSize] = useState(96); // 96px (w-24) by default

  useEffect(() => {
    const updateDimensions = () => {
      const width = window.innerWidth;

      if (width < 450) {
        setRadius(120);
        setCircleSize(64); // w-16
      } else if (width < 640) {
        setRadius(130);
        setCircleSize(80); // w-20
      } else {
        setRadius(150);
        setCircleSize(96); // w-24
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  //We can manually change the size of each logo with the scale property (values range from 0 to 1):
  const sponsors = [
    { id: 1, name: "Red Bull", logo: "/sponsors/redbull.png", url: "#", scale: 1.0 },
    { id: 2, name: "Monster Energy", logo: "/sponsors/monster.png", url: "#", scale: 1.0 },
    { id: 3, name: "Pirelli", logo: "/sponsors/pirelli.png", url: "#", scale: 0.9 },
    { id: 4, name: "Castrol", logo: "/sponsors/castrol.png", url: "#", scale: 0.85 },
    // { id: 5, name: "GoPro", logo: "/sponsors/gopro.png", url: "#", scale: 1.0 },
    // { id: 6, name: "Sparco", logo: "/sponsors/sparco.png", url: "#", scale: 0.8 },
    // { id: 7, name: "Shell", logo: "/sponsors/shell.png", url: "#", scale: 0.7 },
    // { id: 8, name: "Bridgestone", logo: "/sponsors/bridgestone.png", url: "#", scale: 0.8 },
  ];

  return (
    <section className="pb-22 bg-gradient-to-b from-gray-900 to-black relative overflow-x-hidden mb-0">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-primary blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-60 h-60 rounded-full bg-secondary blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-4 text-white">
          Our Partners and Sponsors
        </h2>
        <p className="px-4 text-center text-gray-400 max-w-2xl mx-auto mb-12">
          Proudly collaborating with industry leaders to bring you the best racing experience
        </p>

        {/* Circular Sponsor Carousel */}
        <div className="relative h-[500px] sm:h-[400px] w-full max-w-2xl mx-auto">
          {/* Center Logo - Now properly centered */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gray-800 border-4 border-red-500 flex items-center justify-center shadow-[0_0_15px_2px_rgba(255,0,0,0.4)] z-10">
            <div className="relative w-180 h-80">
              <Image
                src="/vgoLogo.png"
                alt="VGO Racing"
                fill
                sizes="(max-width: 768px) 120px, 180px"
                className="object-contain"
              />
            </div>
          </div>

          {/* Sponsors orbiting around */}
          {sponsors.map((sponsor, index) => {
            const angle = (index * 360) / sponsors.length;
            const x = Math.cos((angle * Math.PI) / 180);
            const y = Math.sin((angle * Math.PI) / 180);

            return (
              <div
                key={sponsor.id}
                className="absolute flex items-center justify-center rounded-full bg-gray-800 border-2 border-white/40 hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/20"
                style={{
                  width: circleSize,
                  height: circleSize,
                  left: `calc(50% + ${radius * x}px)`,
                  top: `calc(50% + ${radius * y}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div 
                  className="relative"
                  style={{
                    width: `${circleSize * sponsor.scale}px`,
                    height: `${circleSize * sponsor.scale}px`,
                  }}
                >
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 64px, 72px"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}