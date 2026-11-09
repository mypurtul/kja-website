import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners";
import About from "./components/About";
import Services from "./components/Services";
import Products from "./components/Products";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { whatsappLink } from "./data/company";

// Tombol WhatsApp melayang. Nomor diambil dari src/data/company.js
const WhatsAppButton = () => {
  const waLink = whatsappLink("Halo PT. KJA, saya ingin bertanya mengenai layanan printer/komputer.");

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-floating-btn"
      title="Chat with us on WhatsApp"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
      />
    </a>
  );
};

export default function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <Partners />
      <About />
      <Services />
      <WhyUs />
      <Products />
      <Contact />
      <Footer />

      <WhatsAppButton />
    </div>
  );
}
