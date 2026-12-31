import { Geist, Geist_Mono, Lato, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import ContactForm from "./components/ContactForm";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CtaSection";
import SmoothScroll from "./components/SmoothScroll";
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



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lato.variable} ${plus_pakarta_sans.variable} antialiased`}
      >
              <SmoothScroll></SmoothScroll>

        <div className="relative z-10 bg-[#F8F8F8]">
          <NavBar></NavBar>
          {children}
        </div>
        <Testimonials></Testimonials>
        {/* <CTASection></CTASection> */}
<ContactForm></ContactForm>
        <Footer></Footer>
      </body>
    </html>
  );
}
