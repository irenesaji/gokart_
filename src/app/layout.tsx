'use client';

import {Saira, Geist, Geist_Mono, Racing_Sans_One, DM_Sans} from "next/font/google";
import "./globals.css";
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { usePathname } from 'next/navigation';
import { LoadingProvider, useLoading } from './contexts/LoadingContext';


const saira = Saira({
  subsets: ['latin'], // Specify the necessary subsets (e.g., 'latin')
  weight: ['400', '700'], // Specify desired weights (e.g., '400', '700')
  // You can also add 'display', 'variable', 'fallback', etc. as needed
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const racing = Racing_Sans_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-racing",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isPageLoading } = useLoading();
  
  // Hide footer on login and register pages
  const shouldShowFooter = pathname !== '/login' && pathname !== '/register';
  
  // Hide navbar and footer during page loading (like on booking page)
  const shouldShowNavAndFooter = !isPageLoading;
  
  return (
    <>
      <html lang="en">
        <head>
          <title>VGO Racing</title>
          <meta name="description" content="Experience speed in every direction!" />
        </head>
        <body
          className={`${saira.className} ${saira.className} antialiased`}
        >
          {shouldShowNavAndFooter && <Navbar />}
          {children}
          {shouldShowNavAndFooter && shouldShowFooter && <Footer />}
        </body>
      </html>
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LoadingProvider>
      <LayoutContent>{children}</LayoutContent>
    </LoadingProvider>
  );
}
