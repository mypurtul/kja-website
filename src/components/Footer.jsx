import React from 'react';
import { company, contact } from '../data/company';

export default function Footer() {
  const primaryColor = '#e86c14';

  return (
    <footer className="footer" style={{ background: '#0a0a0a', padding: '60px 8% 20px 8%', borderTop: '1px solid #222' }}>
      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <img src="/logo-kja.png" alt="KJA Logo" style={{ height: '35px' }} />
            <h2 style={{ color: '#fff', fontSize: '1.5rem', margin: 0, fontWeight: '800' }}>
              K<span style={{ color: primaryColor }}>J</span>A
            </h2>
          </div>
          <p style={{ color: '#888', fontSize: '14px', lineHeight: '1.8' }}>
            <strong>{company.name.toUpperCase()}</strong><br />
            Penyewaan printer tanpa biaya sewa perangkat, dengan pasokan toner berkualitas yang
            sudah mencakup layanan pemeliharaan dan pengiriman.
          </p>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '20px' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#888', fontSize: '14px', lineHeight: '2.5' }}>
            <li><a href="#home" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
            <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Our Services</a></li>
            <li><a href="#products" style={{ color: 'inherit', textDecoration: 'none' }}>Product Catalog</a></li>
            <li><a href="#customers" style={{ color: 'inherit', textDecoration: 'none' }}>Pelanggan</a></li>
            <li><a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li>
            <li><a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '20px' }}>Featured Services</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#888', fontSize: '14px', lineHeight: '2.5' }}>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Printer Leasing Tanpa Biaya Sewa
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Maintenance dan Dukungan Teknis
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Printer Supplies
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Remanufacture Toner
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: '#fff', marginBottom: '20px' }}>Contact Us</h4>
          <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.8' }}>
            {contact.address}<br /><br />
            <strong>Phone:</strong>{' '}
            <a href={`tel:${contact.phoneTel}`} style={{ color: 'inherit', textDecoration: 'none' }}>
              {contact.phoneDisplay}
            </a>
            <br />
            <strong>Email:</strong>{' '}
            <a href={`mailto:${contact.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>
              {contact.email}
            </a>
          </p>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #222', paddingTop: '20px' }}>
        <p style={{ fontSize: '12px', color: '#555', margin: 0 }}>
          © 2026 {company.name.toUpperCase()}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
