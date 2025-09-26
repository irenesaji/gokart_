import {
  Saira,
  Geist,
  Geist_Mono,
  Racing_Sans_One,
  DM_Sans,
} from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";
import { Providers } from "@/lib/providers";

const saira = Saira({
  subsets: ["latin"], // Specify the necessary subsets (e.g., 'latin')
  weight: ["400", "700"], // Specify desired weights (e.g., '400', '700')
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        <title>VGO Racing</title>
        <meta
          name="description"
          content="Experience speed in every direction!"
        />
      </head>
      <body className={`${saira.className} ${saira.className} antialiased`}>
        <Providers>
          <Navbar />
          {children}
          <Toaster position="top-right" richColors />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
