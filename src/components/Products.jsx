import React, { useState } from 'react';

export default function Products() {
  const primaryColor = '#e86c14';
  
  // State untuk filter toner (Jika ingin interaktif)
  const [activeBrand, setActiveBrand] = useState('All');

  const printers = [
    { 
      name: "Epson WorkForce Enterprise", 
      series: "AM-C Series",
      specs: ["100 PPM Speed", "Ultra Low Power", "PrecisionCore Technology"],
      label: "Eco-Friendly Choice",
      img: "https://via.placeholder.com/400x400?text=Epson+Enterprise" 
    },
    { 
      name: "Xerox VersaLink C7020", 
      series: "Color Multi-Function",
      specs: ["High Color Accuracy", "Touchscreen Interface", "Cloud Ready"],
      label: "Best for Creative",
      img: "https://via.placeholder.com/400x400?text=Xerox+VersaLink" 
    },
    { 
      name: "Canon imageRUNNER", 
      series: "Advance DX Series",
      specs: ["Seamless Scanning", "Advanced Security", "Heavy Duty Cycle"],
      label: "Enterprise Leader",
      img: "https://via.placeholder.com/400x400?text=Canon+imageRUNNER" 
    },
    { 
      name: "HP LaserJet Pro MFP", 
      series: "M Series",
      specs: ["Fast First Page Out", "Compact Design", "Dynamic Security"],
      label: "Small Business Favorite",
      img: "https://via.placeholder.com/400x400?text=HP+LaserJet" 
    },
    { 
      name: "Kyocera TASKalfa 3554ci", 
      series: "Production Series",
      specs: ["AI-Powered Features", "Long Life Components", "High Resolution"],
      label: "Efficiency King",
      img: "https://via.placeholder.com/400x400?text=Kyocera+TASKalfa" 
    }
  ];

  // Placeholder data untuk 15 jenis toner (bisa dikategorikan)
  const tonerBrands = ["Epson", "HP", "Xerox", "Canon", "Brother"];

  return (
    <section id="products" style={{ padding: '100px 8%', background: '#fff' }}>
      {/* HEADER SECTION */}
      <div style={{ textAlign: 'center', marginBottom: '70px' }}>
        <span style={{ color: primaryColor, fontWeight: '700', letterSpacing: '2px', fontSize: '13px' }}>
          OUR PREMIUM FLEET
        </span>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111', marginTop: '10px' }}>
          Hardware & <span style={{ color: primaryColor }}>Supplies</span>
        </h2>
      </div>

      {/* PRINTER GRID (5 Items) */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '30px',
        marginBottom: '80px'
      }}>
        {printers.map((p, i) => (
          <div className="product-card" key={i} style={{ 
            background: '#fff', 
            borderRadius: '25px', 
            padding: '25px', 
            border: '1px solid #eee',
            transition: '0.3s'
          }}>
             <div style={{ fontSize: '11px', color: primaryColor, fontWeight: '700', marginBottom: '10px' }}>{p.label}</div>
             <img src={p.img} alt={p.name} style={{ width: '100%', borderRadius: '15px', marginBottom: '20px' }} />
             <h4 style={{ fontSize: '1.2rem', marginBottom: '15px' }}>{p.name}</h4>
             <ul style={{ padding: 0, listStyle: 'none', marginBottom: '20px', textAlign: 'left' }}>
                {p.specs.map((s, idx) => <li key={idx} style={{ fontSize: '13px', color: '#666', marginBottom: '5px' }}>• {s}</li>)}
             </ul>
             <button style={{ width: '100%', padding: '12px', borderRadius: '10px', background: '#111', color: '#fff', border: 'none', cursor: 'pointer' }}>Leasing Info</button>
          </div>
        ))}
      </div>

      {/* TONER CATALOG SECTION (Solusi untuk 15+ Jenis) */}
      <div style={{ 
        background: '#080808', 
        borderRadius: '30px', 
        padding: '50px', 
        color: '#fff',
        textAlign: 'center'
      }}>
        <h3>Premium Toner Catalog</h3>
        <p style={{ color: '#aaa', marginBottom: '30px' }}>Tersedia lebih dari 15+ jenis toner STMC Certified untuk berbagai tipe mesin.</p>
        
        {/* Filter Merk */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {tonerBrands.map(brand => (
            <button 
              key={brand}
              onClick={() => setActiveBrand(brand)}
              style={{ 
                padding: '10px 20px', 
                borderRadius: '50px', 
                background: activeBrand === brand ? primaryColor : 'transparent',
                color: '#fff',
                border: `1px solid ${activeBrand === brand ? primaryColor : '#333'}`,
                cursor: 'pointer'
              }}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* List Toner (Ringkas) */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '15px',
          textAlign: 'left'
        }}>
          {/* Ini adalah placeholder loop untuk 15 jenis toner */}
          {[...Array(15)].map((_, i) => (
            <div key={i} style={{ 
              padding: '15px', 
              background: 'rgba(255,255,255,0.05)', 
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '8px' }}></div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>Toner Series 00{i+1}</div>
                <div style={{ fontSize: '11px', color: '#777' }}>Compatible with {activeBrand}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}