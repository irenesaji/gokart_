import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const websiteUrl = "https://yourwebsite.com"; // Replace with your actual domain

  // Social sharing links
  const shareFacebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    websiteUrl
  )}`;
  const shareInstagram = `https://www.instagram.com/?url=${encodeURIComponent(
    websiteUrl
  )}`;
  const shareX = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    websiteUrl
  )}&text=Check%20out%20this%20awesome%20website!`;
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    websiteUrl
  )}`;

  // Shared link style
  const linkClasses =
    "relative text-[#A9A9A9] hover:text-[#B32428] transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#B32428] after:transition-all after:duration-300 hover:after:w-full";

  return (
    <footer className="w-full bg-[#000000] text-[#FFFFFF] selection:bg-[#B32428]">
      <div className="py-10">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {/* Policies */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-lg">Policies</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className={linkClasses}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={linkClasses}>
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refunds" className={linkClasses}>
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/copyright" className={linkClasses}>
                  Copyright
                </Link>
              </li>
            </ul>
          </div>

          {/* Offers */}
          {/* <div className="space-y-3">
            <h3 className="text-white font-bold text-lg">Special Offers</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/offers/student-discount" className={linkClasses}>
                  Student Discount (20% Off)
                </Link>
              </li>
              <li>
                <Link href="/offers/weekend-special" className={linkClasses}>
                  Weekend Special Package
                </Link>
              </li>
              <li>
                <Link href="/offers/corporate" className={linkClasses}>
                  Corporate Group Rates
                </Link>
              </li>
            </ul>
          </div> */}

          {/* Resources */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-lg">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/faq" className={linkClasses}>
                  FAQs
                </Link>
              </li>
              {/* <li>
                <Link href="/vgospace" className={linkClasses}>
                  Community Forum
                </Link>
              </li> */}
              <li>
                <Link href="/support" className={linkClasses}>
                  Customer Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h3 className="text-white font-bold text-lg">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className={linkClasses}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClasses}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#B32428] shadow-[0_0_15px_2px_rgba(179,36,40,0.6)] my-6"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-y-6 md:flex-row justify-between items-center max-w-6xl mx-auto px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/vgoLogo.png"
              alt="VGO Racing Logo"
              width={150}
              height={80}
              className="object-contain"
            />
          </Link>

          {/* Copyright */}
          <div className="text-sm text-[#A9A9A9] text-center md:text-left">
            © {new Date().getFullYear()} VGO Racing, Inc. All rights reserved.
          </div>

          {/* Social Media */}
          <div className="flex space-x-5 mt-2 md:mt-0">
            {/* Facebook */}
            <a
              href={shareFacebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A9A9A9] hover:text-[#B32428] transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <svg
                className="h-8 w-8 md:h-10 md:w-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M22 12c0-5.523-4.477-10-10-10S2 6.477 
                  2 12c0 4.991 3.657 9.128 8.438 
                  9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 
                  1.492-3.89 3.777-3.89 1.094 0 
                  2.238.195 2.238.195v2.46h-1.26c-1.243 
                  0-1.63.771-1.63 1.562V12h2.773l-.443 
                  2.89h-2.33v6.988C18.343 21.128 
                  22 16.991 22 12z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href={shareInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A9A9A9] hover:text-[#B32428] transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <svg
                className="h-8 w-8 md:h-10 md:w-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12.315 2c2.43 0 2.784.013 
                  3.808.06 1.064.049 1.791.218 
                  2.427.465a4.902 4.902 0 
                  011.772 1.153 4.902 4.902 0 
                  011.153 1.772c.247.636.416 
                  1.363.465 2.427.048 1.067.06 
                  1.407.06 4.123v.08c0 2.643-.012 
                  2.987-.06 4.043-.049 1.064-.218 
                  1.791-.465 2.427a4.902 4.902 0 
                  01-1.153 1.772 4.902 4.902 0 
                  01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 
                  0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 
                  4.902 0 01-1.772-1.153 4.902 
                  4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 
                  4.902 0 011.153-1.772A4.902 
                  4.902 0 015.45 2.525c.636-.247 
                  1.363-.416 2.427-.465C8.901 2.013 
                  9.256 2 11.685 2h.63zM12 
                  6.865a5.135 5.135 0 110 
                  10.27 5.135 5.135 0 
                  010-10.27zm0 1.802a3.333 
                  3.333 0 100 6.666 3.333 
                  3.333 0 000-6.666zm5.338-3.205a1.2 
                  1.2 0 110 2.4 1.2 1.2 0 
                  010-2.4z"
                  clipRule="evenodd"
                />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href={shareX}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A9A9A9] hover:text-[#B32428] transition-colors"
            >
              <span className="sr-only">X</span>
              <svg
                className="h-8 w-8 md:h-10 md:w-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2H21.5l-7.32 8.35L22 22h-7.16l-5.44-7.17L3.68 22H.42l7.79-8.89L2 2h7.32l4.9 6.59L18.24 2z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={shareLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A9A9A9] hover:text-[#B32428] transition-colors"
            >
              <span className="sr-only">LinkedIn</span>
              <svg
                className="h-8 w-8 md:h-10 md:w-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M19 0h-14C2.2 0 0 2.2 0 5v14c0 2.8 
                2.2 5 5 5h14c2.8 0 5-2.2 
                5-5V5c0-2.8-2.2-5-5-5zM7 
                20H4V9h3v11zM5.5 7.7C4.1 
                7.7 3 6.6 3 5.2S4.1 2.7 
                5.5 2.7 8 3.8 8 5.2 6.9 
                7.7 5.5 7.7zM21 20h-3v-5.6c0-1.3-.5-2.2-1.6-2.2-1 
                0-1.6.7-1.9 1.4-.1.2-.1.5-.1.8V20h-3s.1-9 
                0-11h3v1.6c.4-.6 1.1-1.5 2.8-1.5 2 0 
                3.8 1.3 3.8 4.3V20z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
