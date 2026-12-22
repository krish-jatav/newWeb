import { Geist, Geist_Mono, Lato, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
// import Cursor from "./components/Cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"], // Optional: specify weights you need
});
const plus_pakarta_sans = Plus_Jakarta_Sans({
  variable: "--font-plus_pakarta_sans",
  subsets: ["latin"],
  weight: ["400", "700"], // Optional: specify weights you need
});

export const metadata = {
  title: "Yaazhtron Engineering Pvt Ltd",
  description: "Yaazhtron Engineering's official website",
  icons: [
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      url: "/favicon-32x32.png",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      url: "/favicon-16x16.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      url: "/apple-touch-icon.png",
    },
    {
      rel: "manifest",
      url: "/site.webmanifest",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lato.variable} ${plus_pakarta_sans.variable} antialiased`}
      >
        <div className="relative z-10 bg-white">
          <NavBar></NavBar>
          {children}
        </div>

        <Footer></Footer>
      </body>
    </html>
  );
}
