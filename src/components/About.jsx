import React from 'react';

export default function About() {
  const primaryColor = '#e86c14';

  return (
    <section className="section" id="about" style={{ padding: '100px 8%', background: '#fff' }}>
      <div className="about-container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '60px', 
        flexWrap: 'wrap' 
      }}>
        
        {/* GAMBAR DENGAN OVERLAY STATISTIK */}
        <div className="about-image" style={{ flex: '1 1 450px', position: 'relative' }}>
          <img 
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80" 
            alt="PT KJA Team" 
            style={{ width: '100%', borderRadius: '25px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }}
          />
          {/* Badge Pengalaman - Memberikan Rasa Percaya */}
          <div style={{ 
            position: 'absolute', 
            bottom: '20px', 
            left: '-20px', 
            background: primaryColor, 
            color: 'white', 
            padding: '25px', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(232, 108, 20, 0.3)'
          }}>
            <h4 style={{ margin: 0, fontSize: '24px', fontWeight: '800' }}>Official</h4>
            <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>Bussiness Partner</p>
          </div>
        </div>
        
        {/* KONTEN NARASI */}
        <div className="about-content" style={{ flex: '1 1 450px' }}>
          <span style={{ color: primaryColor, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '13px' }}>
            Corporate Identity
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111', margin: '15px 0 25px 0', lineHeight: '1.2' }}>
            Menghilangkan Hambatan Cetak dengan <span style={{ color: primaryColor }}>Solusi Tanpa Investasi</span>
          </h2>
          <p style={{ color: '#555', lineHeight: '1.8', fontSize: '16px', marginBottom: '30px' }}>
            <strong>PT. KARYA JASA ARTA (KJA)</strong> hadir sebagai jawaban atas tingginya biaya operasional IT kantor. 
            Kami merancang model bisnis <strong>Zero-Cost Rental</strong>, di mana perusahaan Anda dapat menggunakan perangkat cetak kelas industri 
            tanpa biaya sewa bulanan. Fokus kami adalah memastikan alur dokumen Anda tetap berjalan sempurna tanpa interupsi teknis.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '12px', borderLeft: `4px solid ${primaryColor}` }}>
              <h4 style={{ margin: '0 0 5px 0', color: '#111' }}>Efisiensi Total</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#777' }}>Sewa perangkat Rp 0, fokus hanya pada pemakaian.</p>
            </div>
            <div style={{ padding: '15px', background: '#f9f9f9', borderRadius: '12px', borderLeft: `4px solid ${primaryColor}` }}>
              <h4 style={{ margin: '0 0 5px 0', color: '#111' }}>Respon Cepat</h4>
              <p style={{ margin: 0, fontSize: '13px', color: '#777' }}>Dukungan teknis on-site untuk kelancaran bisnis.</p>
            </div>
          </div>

          <div style={{ marginTop: '40px' }}>
            <a href="#services" style={{ 
              padding: '15px 35px', 
              background: '#111', 
              color: '#fff', 
              textDecoration: 'none', 
              borderRadius: '50px',
              fontWeight: '600',
              transition: '0.3s'
            }}> Pelajari Layanan Kami </a>
          </div>
        </div>
      </div>
    </section>
  );
}