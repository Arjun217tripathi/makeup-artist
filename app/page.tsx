import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedWork from "@/components/FeaturedWork";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import BeforeAfter from "@/components/BeforeAfter";
import BridalCollection from "@/components/BridalCollection";
import EditorialWork from "@/components/EditorialWork";
import Awards from "@/components/Awards";
import Testimonials from "@/components/Testimonials";
import BehindTheScenes from "@/components/BehindTheScenes";
import InstagramShowcase from "@/components/InstagramShowcase";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FAF8F6] text-[#222222]">
      <Preloader />
      <Navbar />
      <Hero />
      <FeaturedWork />
      <About />
      <Services />
      <Gallery />
      <BeforeAfter />
      <BridalCollection />
      <EditorialWork />
      <Awards />
      <Testimonials />
      <BehindTheScenes />
      <InstagramShowcase />
      <Booking />
      <Footer />
    </main>
  );
}
