import React from 'react';
import { customers } from '../data/company';

export default function Partners() {
  const primaryColor = '#e86c14';

  return (
    <section
      className="partners-section"
      id="customers"
      style={{ padding: '80px 8%', background: '#fcfcfc', borderTop: '1px solid #eee' }}
    >
      {/* HEADER */}
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
        <span style={{ color: primaryColor, fontWeight: '700', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>
          Pelanggan Kami
        </span>
        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '10px', color: '#111' }}>
          Dipercaya Jaringan Rumah Sakit Siloam
        </h2>
        <p style={{ color: '#666', marginTop: '10px', maxWidth: '680px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.6' }}>
          {customers.sites.length} lokasi Siloam Hospitals di berbagai kota menjadi pelanggan PT Karya Jasa Arta.
        </p>
      </div>

      {/* LOGO PELANGGAN */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <div
          style={{
            textAlign: 'center',
            padding: '30px 40px',
            background: '#fff',
            borderRadius: '20px',
            border: '1px solid #eee',
            boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
          }}
        >
          <span style={{ fontSize: '11px', color: primaryColor, fontWeight: '800', display: 'block', marginBottom: '15px' }}>
            Sektor Kesehatan
          </span>
          <img
            src="/logo-siloam.png"
            alt="Siloam Hospitals"
            style={{ height: '60px', width: 'auto', marginBottom: '15px' }}
          />
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#333', margin: 0, lineHeight: '1.4' }}>
            PT Siloam International Hospitals Tbk
          </p>
        </div>
      </div>

      {/* DAFTAR LOKASI */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '12px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        {customers.sites.map((site) => (
          <div
            key={site}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 16px',
              background: '#fff',
              border: '1px solid #eee',
              borderRadius: '12px',
              fontSize: '13px',
              color: '#444',
              fontWeight: '500',
            }}
          >
            <span style={{ color: primaryColor, fontWeight: '700' }}>✓</span>
            {site}
          </div>
        ))}
      </div>

      {/* AJAKAN */}
      <p style={{ textAlign: 'center', marginTop: '40px', color: '#555', fontSize: '15px' }}>
        Ingin menjadi pelanggan berikutnya?
        <a href="#contact" style={{ color: primaryColor, fontWeight: '700', textDecoration: 'none', marginLeft: '8px' }}>
          Hubungi kami
        </a>
      </p>
    </section>
  );
}
