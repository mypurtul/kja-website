import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);
  const primaryColor = '#e86c14';

  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="hero" id="home" style={{ 
      background: '#080808', 
      minHeight: '100vh', // Menggunakan minHeight agar tidak terpotong di layar HP pendek
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      textAlign: 'center',
      overflow: 'hidden',
      position: 'relative',
      width: '100%',
      // PERBAIKAN: Berikan padding top yang lebih besar khusus untuk ruang Navbar di mobile
      paddingTop: '100px', 
      paddingBottom: '60px' 
    }}>
      {/* LOGO BACKGROUND */}
      <div 
        className="hero-bg-logo"
        style={{ 
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, calc(-50% + ${offsetY * 0.4}px))`,
          opacity: 0.05,
          zIndex: 1,
          pointerEvents: 'none'
        }}
      >
        <img src="/logo-kja.png" alt="KJA Watermark" style={{ width: 'min(600px, 90vw)' }} />
      </div>

      {/* CONTENT WRAPPER */}
      <div className="hero-content" style={{ 
        zIndex: 2, 
        width: '100%', 
        maxWidth: '1000px', 
        padding: '0 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        
        {/* BADGE - Ditambahkan Margin Top Tambahan */}
        <div style={{ 
          display: 'inline-flex', 
          background: 'rgba(232, 108, 20, 0.1)', 
          padding: '8px 20px', 
          borderRadius: '50px', 
          border: `1px solid ${primaryColor}`,
          marginBottom: '20px',
          marginTop: '20px' // Tambahan jarak agar tidak mepet navbar
        }}>
          <span style={{ color: primaryColor, fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>
            ⚡ Transform Your Office Productivity
          </span>
        </div>

        <h1 style={{ 
          fontSize: 'clamp(1.8rem, 10vw, 4.5rem)', // Sedikit dikecilkan batas bawahnya untuk HP
          fontWeight: '900', 
          color: '#fff', 
          lineHeight: '1.1',
          marginBottom: '20px',
          textTransform: 'uppercase'
        }}>
          Zero <span style={{ color: primaryColor }}>Investment</span>.<br />
          Professional Printing.
        </h1>

        <p style={{ 
          fontSize: 'clamp(0.9rem, 4vw, 1.2rem)', // Responsif untuk teks deskripsi
          color: '#aaa', 
          lineHeight: '1.6', 
          marginBottom: '35px',
          maxWidth: '750px' 
        }}>
          Miliki armada printer kelas industri tanpa biaya sewa bulanan dan beban aset. 
          Kami menanggung pemeliharaan untuk operasional tanpa hambatan.
        </p>

        {/* BUTTON GROUP */}
        <div className="hero-btns" style={{ 
          display: 'flex', 
          gap: '15px', 
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          width: '100%',
          marginBottom: '40px'
        }}>
          <button 
            onClick={scrollToContact} 
            className="btn-primary"
            style={{ 
              padding: '16px 30px', 
              fontSize: '15px', 
              fontWeight: '700',
              minWidth: '180px',
              cursor: 'pointer',
              border: 'none',
              borderRadius: '8px',
              backgroundColor: primaryColor,
              color: '#fff'
            }}
          >
            Start Free Trial
          </button>
          
          <button 
            className="btn-outline"
            style={{ 
              padding: '16px 30px', 
              fontSize: '15px', 
              fontWeight: '700', 
              background: 'transparent', 
              color: '#fff', 
              border: '1px solid #444',
              borderRadius: '8px',
              cursor: 'pointer',
              minWidth: '180px'
            }}
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How it Works?
          </button>
        </div>

        {/* TRUST INDICATOR - Dioptimalkan untuk Mobile */}
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          borderTop: '1px solid #222', 
          paddingTop: '25px', 
          opacity: 0.8,
          justifyContent: 'center',
          width: '100%',
          flexWrap: 'nowrap' // Paksa tetap sejajar di mobile jika cukup, atau wrap jika tidak
        }}>
          <div style={{ flex: 1 }}>
            <h4 style={{ color: '#fff', margin: '0', fontSize: '1.2rem' }}>Rp 0</h4>
            <p style={{ color: '#666', fontSize: '9px', margin: 0, textTransform: 'uppercase' }}>Rental</p>
          </div>
          <div style={{ flex: 1, borderLeft: '1px solid #222' }}>
            <h4 style={{ color: '#fff', margin: '0', fontSize: '1.2rem' }}>100%</h4>
            <p style={{ color: '#666', fontSize: '9px', margin: 0, textTransform: 'uppercase' }}>Service</p>
          </div>
          <div style={{ flex: 1, borderLeft: '1px solid #222' }}>
            <h4 style={{ color: '#fff', margin: '0', fontSize: '1.2rem' }}>24h</h4>
            <p style={{ color: '#666', fontSize: '9px', margin: 0, textTransform: 'uppercase' }}>Response</p>
          </div>
        </div>
      </div>
    </header>
  );
}