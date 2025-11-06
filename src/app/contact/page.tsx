"use client";

import Link from "next/link";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa";

export default function ContactPage() {
  const renderContent = (item: string) => {
    if (item.includes("@")) {
      // Email link
      return (
        <a
          href={`mailto:${item.trim()}`}
          className="text-white hover:text-red-500 font-semibold transition-colors"
        >
          {item}
        </a>
      );
    } else if (item.match(/\+?\d/)) {
      // Phone link
      const phoneNumber = item.match(/\+?\d[\d\s]+/);
      return (
        <a
          href={`tel:${phoneNumber ? phoneNumber[0].replace(/\s+/g, "") : item}`}
          className="text-white hover:text-red-500 font-semibold transition-colors"
        >
          {item}
        </a>
      );
    } else {
      // Regular text (like address)
      return <span className="text-gray-300">{item}</span>;
    }
  };

  const contactCards = [
    {
      icon: <FiPhone />,
      title: "Phone",
      content: [
        "Main Office",
        "+91 98765 43210",
        "Support",
        "+91 91234 56789",
      ],
    },
    {
      icon: <FiMail />,
      title: "Email",
      content: [
        "General Inquiries",
        "careers@vanorarobots.com",
        "Support",
        "careers@vanorarobots.com",
      ],
    },
    {
      icon: <FiMapPin />,
      title: "Locations",
      content: [
        "Mumbai Track, VGO Racing Circuit, Mangaluru, Karnataka 575001",
        "Bangalore Track, VGO Racing Arena, Bangalore, Karnataka 560001",
      ],
    },
  ];

  const socials = [
    { name: "Facebook", icon: <FaFacebook />, url: "#" },
    { name: "Instagram", icon: <FaInstagram />, url: "https://www.instagram.com/vgoracing?igsh=MTd5ZWx1bDB6OHhkcA==" },
    { name: "YouTube", icon: <FaYoutube />, url: "#" },
    { name: "LinkedIn", icon: <FaLinkedin />, url: "#" },
  ];

  return (
    <section className="py-20 px-6 bg-gray-900">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 tracking-tight bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
          Have questions, feedback, or want to collaborate? We'd love to hear from you.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {contactCards.map((card, index) => (
          <div
            key={index}
            className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 text-left"
          >
            <div className="flex items-center gap-3 mb-4 text-red-500 text-3xl">
              {card.icon}
              <h3 className="text-xl sm:text-2xl font-bold text-white">{card.title}</h3>
            </div>
            <div className="space-y-2">
              {card.content.map((item, idx) => (
                <p key={idx} className="text-gray-300 text-base">
                  {renderContent(item)}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-5 mt-10">
        {socials.map((s, index) => (
          <Link
            target="_blank"
            rel="noopener noreferrer"
            key={index}
            href={s.url}
            aria-label={s.name}
            className="text-2xl text-gray-400 hover:text-red-500 transition"
          >
            {s.icon}
          </Link>
        ))}
      </div>
    </section>
  );
}






















