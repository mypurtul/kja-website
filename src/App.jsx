import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Partners from "./components/Partners"; 
import About from "./components/About";
import Services from "./components/Services";
import Products from "./components/Products";
import WhyUs from "./components/WhyUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// 1. Tambahkan Komponen WhatsAppButton di sini
const WhatsAppButton = () => {
  const phoneNumber = "62811898194"; // Nomor PT. KJA
  const message = "Halo PT. KJA, saya ingin bertanya mengenai layanan printer/komputer.";
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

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
      
      {/* 2. Panggil komponennya di paling bawah sebelum penutup div */}
      <WhatsAppButton />
    </div>
  );
}