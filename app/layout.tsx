import type { Metadata } from "next";
import { Montserrat, Caveat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-montserrat",
});

// Memanggil font aksara sambung (Caveat)
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-doodle",
});

export const metadata: Metadata = {
  title: "Mochamad Yoga Nofan N | Creative Developer",
  description: "Portofolio interaktif Yoga Nofan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Memasukkan variabel font ke dalam body */}
      <body className={`${montserrat.variable} ${caveat.variable} font-sans bg-white text-black antialiased`}>
        {children}
      </body>
    </html>
  );
}