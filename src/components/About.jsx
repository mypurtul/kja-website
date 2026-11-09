import React from 'react';
import { company, businessLines, vision, mission, legalDocs, customers } from '../data/company';

export default function About() {
  const primaryColor = '#e86c14';
  const yearsActive = new Date().getFullYear() - company.foundedYear;

  const facts = [
    { value: `${yearsActive} tahun`, label: 'Berpengalaman di bidang komputer dan printer' },
    { value: `${customers.sites.length} lokasi`, label: `Pelanggan ${customers.group} di berbagai kota` },
    { value: `${businessLines.length} bidang usaha`, label: 'Perangkat, maintenance, supplies, dan toner' },
  ];

  return (
    <section className="section" id="about" style={{ padding: '100px 8%', background: '#fff' }}>
      {/* BARIS 1: FAKTA + PROFIL */}
      <div style={{ display: 'flex', alignItems: 'stretch', gap: '50px', flexWrap: 'wrap' }}>
        {/* PANEL FAKTA PERUSAHAAN */}
        <div
          style={{
            flex: '1 1 340px',
            background: '#0a0a0a',
            color: '#fff',
            borderRadius: '25px',
            padding: '45px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '6px' }}>Berdiri sejak</div>
          <div style={{ fontSize: '4rem', fontWeight: '900', lineHeight: '1', color: primaryColor, marginBottom: '35px' }}>
            {company.foundedYear}
          </div>

          {facts.map((f) => (
            <div key={f.value} style={{ borderTop: '1px solid #222', padding: '18px 0' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: '800' }}>{f.value}</div>
              <div style={{ fontSize: '13px', color: '#888', marginTop: '4px', lineHeight: '1.5' }}>{f.label}</div>
            </div>
          ))}
        </div>

        {/* PROFIL + BIDANG USAHA */}
        <div style={{ flex: '1 1 480px' }}>
          <span style={{ color: primaryColor, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '13px' }}>
            Tentang Perusahaan
          </span>
          <h2 style={{ fontSize: '2.3rem', fontWeight: '800', color: '#111', margin: '15px 0 20px 0', lineHeight: '1.2' }}>
            Mitra komputer dan printer untuk bisnis Anda <span style={{ color: primaryColor }}>sejak {company.foundedYear}</span>
          </h2>
          <p style={{ color: '#555', lineHeight: '1.8', fontSize: '16px', marginBottom: '30px' }}>
            <strong>{company.name.toUpperCase()} ({company.shortName})</strong> berdiri berdasarkan Akta Notaris No. 8
            tanggal 25 April 2007. Pekerjaan kami didukung tenaga ahli yang berpengalaman di bidangnya, dengan fokus pada
            kualitas pekerjaan dan kebutuhan pelanggan.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {businessLines.map((b) => (
              <div
                key={b.title}
                style={{ padding: '16px', background: '#f9f9f9', borderRadius: '12px', borderLeft: `4px solid ${primaryColor}` }}
              >
                <h4 style={{ margin: '0 0 6px 0', color: '#111' }}>{b.title}</h4>
                <p style={{ margin: 0, fontSize: '13px', color: '#666', lineHeight: '1.6' }}>{b.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '35px' }}>
            <a
              href="#services"
              style={{
                padding: '15px 35px',
                background: '#111',
                color: '#fff',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: '600',
              }}
            >
              Pelajari Layanan Kami
            </a>
          </div>
        </div>
      </div>

      {/* BARIS 2: VISI & MISI */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginTop: '70px',
        }}
      >
        <div style={{ padding: '30px', border: '1px solid #eee', borderRadius: '20px' }}>
          <h3 style={{ color: primaryColor, fontSize: '1.1rem', marginBottom: '12px' }}>Visi</h3>
          <p style={{ margin: 0, color: '#444', lineHeight: '1.7' }}>{vision}</p>
        </div>
        <div style={{ padding: '30px', border: '1px solid #eee', borderRadius: '20px' }}>
          <h3 style={{ color: primaryColor, fontSize: '1.1rem', marginBottom: '12px' }}>Misi</h3>
          <p style={{ margin: 0, color: '#444', lineHeight: '1.7' }}>{mission}</p>
        </div>
      </div>

      {/* BARIS 3: LEGALITAS */}
      <div style={{ marginTop: '70px' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#111', marginBottom: '8px' }}>Legalitas Perusahaan</h3>
        <p style={{ color: '#666', marginTop: 0, marginBottom: '25px', fontSize: '14px' }}>
          Dokumen legal dan identitas usaha {company.name}.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {legalDocs.map((d) => (
            <div key={d.label} style={{ padding: '18px 20px', background: '#f9f9f9', borderRadius: '12px' }}>
              <div style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>{d.label}</div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#111', wordBreak: 'break-word' }}>{d.value}</div>
              {d.note ? <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>{d.note}</div> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
