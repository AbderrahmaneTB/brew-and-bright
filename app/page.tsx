import About from "../components/About";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Menu from "../components/Menu";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import WhySpecial from "../components/WhySpecial";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="bg-cream text-brown">
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <WhySpecial />
      </main>
      <Footer />
    </>
  );
}
