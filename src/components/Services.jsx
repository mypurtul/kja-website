import React from 'react';

export default function Services() {
  const primaryColor = '#e86c14';

  const services = [
    { 
      title: "Zero-Cost Leasing", 
      desc: "Eliminasi biaya investasi awal perangkat IT. Dapatkan armada printer premium tanpa biaya sewa bulanan.",
      benefits: ["No Capital Expenditure", "High-End Device Models", "Flexible Contract Terms"],
      icon: "🏢" 
    },
    { 
      title: "Complimentary Service", 
      desc: "Fokus pada bisnis Anda, biarkan kami yang menangani teknisnya secara profesional tanpa biaya tambahan.",
      benefits: ["Regular Maintenance", "On-site Technical Support", "Replacement Unit Guarantee"],
      icon: "🛠️" 
    },
    { 
      title: "Premium Toner Management", 
      desc: "Optimalisasi anggaran melalui sistem berbasis pemakaian. Investasi Anda murni untuk hasil cetak berkualitas.",
      benefits: ["Pay-per-Use Model", "High-Yield Quality Toner", "Automated Stock Supply"],
      icon: "🧪" 
    }
  ];

  return (
    <section className="section" id="services" style={{ padding: '100px 8%', background: '#ffffff' }}>
      {/* HEADER DENGAN VALUE PROPOSITION JELAS */}
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h2 style={{ fontSize: '2.8rem', fontWeight: '800', color: '#111', letterSpacing: '-1px' }}>
          Our <span style={{ color: primaryColor }}>Services</span>
        </h2>
        <div style={{ width: '60px', height: '4px', background: primaryColor, margin: '20px auto' }}></div>
        <p style={{ color: '#555', maxWidth: '700px', margin: '0 auto', fontSize: '18px', lineHeight: '1.6' }}>
          Kami mentransformasi cara perusahaan Anda mengelola dokumen dengan menghilangkan beban aset dan biaya pemeliharaan.
        </p>
      </div>

      {/* GRID SERVICES */}
      <div className="grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '40px' 
      }}>
        {services.map((s, i) => (
          <div className="card" key={i} style={{
            padding: '50px 35px',
            background: '#fff',
            borderRadius: '24px',
            border: '1px solid #f0f0f0',
            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ fontSize: '45px', marginBottom: '25px' }}>{s.icon}</div>
            
            <h3 style={{ marginBottom: '15px', fontSize: '1.6rem', color: '#111', fontWeight: '700' }}>{s.title}</h3>
            
            <p style={{ color: '#666', lineHeight: '1.6', fontSize: '15px', marginBottom: '25px', minHeight: '70px' }}>
              {s.desc}
            </p>

            {/* BENEFIT LIST - POIN PEMIKAT UTAMA */}
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 30px 0', borderTop: '1px solid #f5f5f5', paddingTop: '20px' }}>
              {s.benefits.map((benefit, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', fontSize: '14px', color: '#444', fontWeight: '500' }}>
                  <span style={{ color: primaryColor, marginRight: '10px', fontWeight: 'bold' }}>✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* FOOTER SERVICE: DYNAMIC CTA */}
      <div style={{ 
        marginTop: '60px', 
        textAlign: 'center', 
        padding: '30px', 
        background: '#fcfcfc', 
        borderRadius: '15px',
        border: '1px dashed #ddd'
      }}>
        <p style={{ margin: 0, color: '#555', fontSize: '15px' }}>
          *Ingin konsultasi efisiensi biaya kantor? 
          <a href="#contact" style={{ color: primaryColor, fontWeight: '700', textDecoration: 'none', marginLeft: '8px' }}>
            Hubungi Spesialis Kami →
          </a>
        </p>
      </div>
    </section>
  );
}