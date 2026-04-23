import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 (Sun), 1 (Mon) - 6 (Sat)
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour + minute / 60;

      let open = false;

      // Logika Senin (1) - Jumat (5): 08:00 - 16:30 (16.5)
      if (day >= 1 && day <= 5) {
        if (currentTime >= 8 && currentTime < 16.5) {
          open = true;
        }
      } 
      // Logika Sabtu (6): 08:00 - 12:00
      else if (day === 6) {
        if (currentTime >= 8 && currentTime < 12) {
          open = true;
        }
      }

      setIsOpen(open);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <header className={`navbar-container ${scrolled ? 'navbar-shrunk' : ''}`}>
      {/* TOP BAR: Info Jam Operasional Dinamis */}
      <div className="top-bar">
        <div className="top-bar-content">
          <div className="top-bar-item">
            <span className={`status-dot ${isOpen ? 'online' : 'offline'}`}></span>
            <span style={{ fontWeight: '700' }}>
              {isOpen ? 'Open Now' : 'Closed Now'}
            </span>
            <span className="schedule-text">
              | Mon - Fri: 08:00 - 16:30 | Sat: 08:00 - 12:00
            </span>
          </div>
          <div className="top-bar-item desktop-only">
            <span>📍</span> Tangerang, Indonesia
          </div>
        </div>
      </div>

      {/* NAVBAR UTAMA */}
      <nav className="navbar">
        <a href="/" className="logo-link">
          <img 
            src="/logo-kja.png" 
            alt="KJA Logo" 
            className="nav-logo-img"
          />
          <div className="nav-brand-text">
            K<span style={{ color: '#e86c14' }}>J</span>A
          </div>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">
            Get a Quote
          </a>
        </div>
      </nav>
    </header>
  );
}