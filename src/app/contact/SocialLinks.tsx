// components/contact/SocialLinks.tsx
import Link from "next/link";
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function SocialLinks() {
  const socials = [
    { name: "Facebook", icon: <FaFacebook />, url: "#" },
    { name: "Instagram", icon: <FaInstagram />, url: "https://www.instagram.com/vgoracing?igsh=MTd5ZWx1bDB6OHhkcA==" },
    { name: "YouTube", icon: <FaYoutube />, url: "#" },
    { name: "LinkedIn", icon: <FaLinkedin />, url: "#" },
    { name: "Twitter", icon: <FaTwitter />, url: "#" },
  ];

  return (
    <div className="flex justify-center gap-5 mt-10">
      {socials.map((s, index) => (
        <Link
          target="_blank" rel="noopener noreferrer"
          key={index}
          href={s.url}
          aria-label={s.name}
          className="text-2xl text-gray-400 hover:text-red-500 transition"
        >
          {s.icon}
        </Link>
      ))}
    </div>
  );
}
