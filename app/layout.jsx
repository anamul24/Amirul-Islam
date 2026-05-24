import { Playfair_Display, Geist, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});
const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-bengali",
});
export const metadata = {
  title: "Amirul Islam ",
  description:
    "Portfolio of Amirul Islam, Legal Operations & International Law expert.",
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={cn(
        "scroll-smooth",
        playfair.variable,
        "font-sans",
        geist.variable,
        hindSiliguri.variable,
      )}
    >
      <body
        className="font-sans bg-[#1a1f2c] text-slate-200 antialiased selection:bg-[#A48252] selection:text-white"
        suppressHydrationWarning
      >
        <CustomCursor />
        <Navbar />
        {children}
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
