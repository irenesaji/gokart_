"use client";

import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

const faqs: FAQ[] = [
  // General Questions
  {
    question: "What is VGO Racing?",
    answer: "VGO Racing is a premier go-karting facility offering professional-grade electric karts on a 500m championship circuit. We provide thrilling racing experiences for individuals, groups, and corporate events with a focus on safety and excitement."
  },
  {
    question: "Do I need prior racing experience?",
    answer: "Not at all! Our facility welcomes racers of all skill levels, from complete beginners to experienced racers. We provide a comprehensive safety briefing and training session before every race to ensure everyone feels comfortable and safe on the track."
  },
  {
    question: "What are your operating hours?",
    answer: "We're open Monday to Friday from 12:00 PM to 10:00 PM, and weekends (Saturday & Sunday) from 10:00 AM to 11:00 PM. Last entry is 30 minutes before closing time."
  },
  {
    question: "Where are you located?",
    answer: "We're located at VGO Racing Track, easily accessible from the main city center. Check our Contact page for detailed directions and map location."
  },

  // Booking & Pricing
  {
    question: "How do I book a session?",
    answer: "You can book online through our website by visiting the 'Book Now' page, or call us directly at +91 7022254378. We recommend booking in advance, especially for weekends and special events."
  },
  {
    question: "What packages do you offer?",
    answer: "We offer several packages: 10 Laps (₹700), 20 Laps (₹1200 - Save ₹200), 30 Laps (₹1600 - Save ₹500), and Group Packages (₹500/person for 4+ people, 10 laps each). All packages include safety gear and training."
  },
  {
    question: "Can I get a refund if I cancel?",
    answer: "Cancellations made 24 hours before your scheduled session are eligible for a full refund. Cancellations made within 24 hours may be subject to a cancellation fee. Please check our refund policy for detailed terms."
  },
  {
    question: "Do you offer group discounts?",
    answer: "Yes! Our Group Package offers great value at ₹500 per person for groups of 4 or more. We also offer special corporate packages and event packages. Contact us for customized group bookings."
  },

  // Safety & Requirements
  {
    question: "What is the minimum age requirement?",
    answer: "Drivers must be at least 8 years old and at least 140cm tall to operate our karts. We have adjustable seats to accommodate drivers up to 195cm tall."
  },
  {
    question: "What safety equipment is provided?",
    answer: "We provide all necessary safety equipment including helmets, racing suits, and gloves. Our karts feature 5-point harnesses, roll cages, and speed limiters. All equipment meets international safety standards."
  },
  {
    question: "What should I wear?",
    answer: "Wear comfortable, closed-toe shoes (no sandals or flip-flops) and comfortable clothing. We provide racing suits to wear over your clothes. Avoid loose jewelry and tie back long hair."
  },
  {
    question: "Are there any health restrictions?",
    answer: "For safety reasons, pregnant women cannot race. Those with heart conditions, back/neck problems, or recent injuries should consult with our staff before racing. All participants must be in good general health."
  },

  // Track & Karts
  {
    question: "What kind of karts do you use?",
    answer: "We use state-of-the-art 4000W electric karts with instant torque and adjustable speeds (20-60 km/h). Our electric karts are environmentally friendly, nearly silent, and provide consistent performance."
  },
  {
    question: "How long is the track?",
    answer: "Our professional circuit is 500 meters long with 12 challenging turns, designed to test your racing skills. The track features FIA-approved safety barriers and a professional timing system."
  },
  {
    question: "Can I race against my friends?",
    answer: "Absolutely! Racing with friends is one of the best parts of go-karting. Book together and compete head-to-head on our leaderboard. We display real-time lap times during your session."
  },
  {
    question: "What's the fastest lap time?",
    answer: "Our current track record is 39.87 seconds, held by Lance Stroll since 2023. Daily fastest lap times are posted on our leaderboard. Think you can beat it?"
  },

  // Events & Competitions
  {
    question: "Do you host racing competitions?",
    answer: "Yes! We regularly host racing competitions including our VGO Championship, Friday Night Racing League, and special events. Check our Events page for upcoming competitions and registration details."
  },
  {
    question: "Can I book for a corporate event?",
    answer: "Absolutely! We offer customized corporate packages perfect for team building, client entertainment, and company celebrations. Packages can include exclusive track time, catering, and trophies. Contact us for a custom quote."
  },
  {
    question: "Do you offer birthday party packages?",
    answer: "Yes! We offer special birthday packages that include racing sessions, a dedicated party area, and optional catering. It's the perfect way to celebrate with an adrenaline-packed experience."
  },
  {
    question: "How do I join the racing league?",
    answer: "Our Friday Night Racing League is open to all skill levels! Simply register online or in-person, and join us every Friday from 8:00 PM to 11:00 PM. Points accumulate throughout the season with prizes for champions."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Find everything you need to know about VGO Racing.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-black to-red-500/60 backdrop-blur border border-red-500/30 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-red-500/10 transition-colors"
                >
                  <div className="flex-1 pr-4">
                    <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                  </div>
                  <svg
                    className={`w-6 h-6 text-red-500 transform transition-transform duration-300 flex-shrink-0 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-5 pt-2 border-t border-red-500/20">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
