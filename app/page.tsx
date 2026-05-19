import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Categories from "../components/Categories";
import FeaturedBikes from "../components/FeaturedBikes";
import WhyChooseUs from "../components/WhyChooseUs";
import Contact from "../components/Contact";
import WhatsAppButton from "../components/WhatsAppButton";

export default function Home() {
  return (
    <div className="bg-neutral-950 text-neutral-100 font-sans antialiased selection:bg-red-600 selection:text-white overflow-x-hidden">
      <WhatsAppButton />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Categories />
        <FeaturedBikes />
        <WhyChooseUs />
        <Contact />
      </main>
      <footer className="bg-neutral-950 border-t border-neutral-900 py-8 text-center text-xs text-neutral-500">
        <p>&copy; {new Date().getFullYear()} Quality Bikes In Kampala. All Rights Reserved.</p>
      </footer>
    </div>
  );
}