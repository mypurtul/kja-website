import React from 'react';

export default function Partners() {
  const primaryColor = '#e86c14';

  return (
    <section className="partners-section" style={{ 
      padding: '80px 8%', 
      background: '#fcfcfc', // Background sedikit off-white agar logo lebih terlihat
      borderTop: '1px solid #eee'
    }}>
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span style={{ 
          color: primaryColor, 
          fontWeight: '700', 
          fontSize: '12px', 
          letterSpacing: '2px', 
          textTransform: 'uppercase' 
        }}>
          Strategic Alliance
        </span>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '800', 
          marginTop: '10px',
          color: '#111' 
        }}>
          Trusted by Industry Leaders
        </h2>
        <p style={{ color: '#777', marginTop: '10px' }}>
          Kami dipercaya oleh institusi besar untuk menjaga kelancaran operasional dokumen mereka.
        </p>
      </div>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        gap: '40px',
        flexWrap: 'wrap'
      }}>
        {/* PARTNER CARD: SILOAM */}
        <div style={{ 
          textAlign: 'center',
          maxWidth: '300px',
          padding: '30px',
          background: '#fff',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          filter: 'grayscale(100%)', 
          opacity: '0.6',
          transition: '0.4s all ease',
          cursor: 'pointer',
          border: '1px solid #eee'
        }}
        onMouseOver={e => {
          e.currentTarget.style.filter = 'grayscale(0%)';
          e.currentTarget.style.opacity = '1';
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.borderColor = primaryColor;
        }}
        onMouseOut={e => {
          e.currentTarget.style.filter = 'grayscale(100%)';
          e.currentTarget.style.opacity = '0.6';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.borderColor = '#eee';
        }}
        >
          <span style={{ fontSize: '10px', color: primaryColor, fontWeight: '800', display: 'block', marginBottom: '15px' }}>
            HEALTHCARE SECTOR
          </span>
          
          <img 
            src="/logo-siloam.png" 
            alt="Siloam Hospitals" 
            style={{ 
              height: '60px', // Mengatur tinggi tetap agar rapi jika ada logo lain nanti
              width: 'auto',
              marginBottom: '20px'
            }} 
          />
          
          <p style={{ 
            fontSize: '13px', 
            fontWeight: '700', 
            color: '#333',
            margin: 0,
            lineHeight: '1.4'
          }}>
            PT Siloam International Hospitals Tbk
          </p>
        </div>

        {/* PLACEHOLDER UNTUK KLIEN BERIKUTNYA (Opsional, memberikan kesan sedang berkembang) */}
        <div style={{ 
          textAlign: 'center',
          width: '200px',
          padding: '20px',
          opacity: '0.3',
          border: '1px dashed #ccc',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          color: '#888',
          fontWeight: '600'
        }}>
          Your Company Next?
        </div>

      </div>
    </section>
  );
}