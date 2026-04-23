import React from 'react';

export default function WhyUs() {
  const primaryColor = '#e86c14';

  const benefits = [
    { 
      title: "Operational Efficiency", 
      desc: "Hilangkan beban biaya tetap (fixed cost) sewa perangkat. Alihkan anggaran Anda untuk pertumbuhan inti bisnis.", 
      icon: "📈",
      stat: "Save up to 30%"
    },
    { 
      title: "Business Continuity", 
      desc: "Jaminan unit pengganti jika perbaikan memakan waktu lebih dari 24 jam. Bisnis Anda tidak akan pernah berhenti.", 
      icon: "🔄",
      stat: "24-Hour Recovery"
    },
    { 
      title: "Preventive Care", 
      desc: "Teknisi kami datang sebelum masalah muncul. Pemeliharaan proaktif setiap bulan secara otomatis.", 
      icon: "🛡️",
      stat: "Monthly Checkup"
    },
    { 
      title: "Zero Logistic Fee", 
      desc: "Pengiriman armada dan pasokan toner tepat waktu tanpa biaya logistik tambahan ke lokasi Anda.", 
      icon: "🚚",
      stat: "100% Free Shipping"
    }
  ];

  return (
    <section className="why-us" style={{ background: '#0a0a0a', padding: '100px 8%', color: 'white' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '70px' }}>
        <span style={{ color: primaryColor, textTransform: 'uppercase', letterSpacing: '3px', fontSize: '14px', fontWeight: '700', marginBottom: '10px' }}>
          Value Proposition
        </span>
        <h2 style={{ fontSize: '2.8rem', fontWeight: '800', margin: 0 }}>
          Mengapa <span style={{ color: primaryColor }}>PT. KJA</span>?
        </h2>
        <p style={{ color: '#888', maxWidth: '600px', marginTop: '20px', fontSize: '16px', lineHeight: '1.6' }}>
          Kami bukan sekadar penyedia perangkat. Kami adalah mitra yang memastikan alur kerja dokumen Anda berjalan sempurna tanpa gangguan biaya dan teknis.
        </p>
      </div>

      <div className="grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '25px' 
      }}>
        {benefits.map((item, i) => (
          <div className="why-card" key={i} style={{ 
            background: '#151515', 
            padding: '40px 30px', 
            borderRadius: '20px', 
            border: '1px solid #222',
            position: 'relative',
            overflow: 'hidden',
            transition: '0.3s ease'
          }}>
            {/* Badge Statistik untuk memikat mata */}
            <div style={{ 
              position: 'absolute', 
              top: '0', 
              right: '0', 
              background: '#222', 
              padding: '5px 15px', 
              fontSize: '10px', 
              color: primaryColor, 
              borderRadius: '0 0 0 15px',
              fontWeight: '700',
              borderLeft: `1px solid ${primaryColor}`,
              borderBottom: `1px solid ${primaryColor}`
            }}>
              {item.stat}
            </div>

            <div style={{ fontSize: '40px', marginBottom: '20px' }}>{item.icon}</div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#fff' }}>{item.title}</h3>
            <p style={{ color: '#777', fontSize: '14px', lineHeight: '1.7', margin: 0 }}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Trust Bar / Social Proof */}
      <div style={{ marginTop: '80px', textAlign: 'center', opacity: '0.5' }}>
        <p style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '30px' }}>
          Trusted by Industry Leaders
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', flexWrap: 'wrap', filter: 'grayscale(100%)' }}>
          {/* Anda bisa masukkan placeholder logo perusahaan klien di sini */}
          <span style={{ fontSize: '18px', fontWeight: '700' }}>CORPORATE</span>
          <span style={{ fontSize: '18px', fontWeight: '700' }}>LOGISTICS</span>
          <span style={{ fontSize: '18px', fontWeight: '700' }}>MANUFACTURING</span>
          <span style={{ fontSize: '18px', fontWeight: '700' }}>BANKING</span>
        </div>
      </div>
    </section>
  );
}