import { ReactNode } from "react";

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  content: string[];
}

export default function ContactCard({ icon, title, content }: ContactCardProps) {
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

  return (
    <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50 hover:border-red-500/50 transition-all duration-300 text-left">
      <div className="flex items-center gap-3 mb-4 text-red-500 text-3xl">
        {icon}
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      <div className="space-y-2">
        {content.map((item, index) => (
          <p key={index} className="text-gray-300 text-base">
            {renderContent(item)}
          </p>
        ))}
      </div>
    </div>
  );
}


