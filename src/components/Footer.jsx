import React from 'react';

export default function Footer() {
  // Menggunakan warna oranye KJA secara langsung agar aman di inline style
  const primaryColor = '#e86c14';

  return (
    <footer className="footer" style={{ background: '#0a0a0a', padding: '60px 8% 20px 8%', borderTop: '1px solid #222' }}>
      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
        
        {/* KOLOM 1: BRANDING */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <img src="/logo-kja.png" alt="KJA Logo" style={{ height: '35px' }} />
            <h2 style={{ color: '#fff', fontSize: '1.5rem', margin: 0, fontWeight: '800' }}>
              K<span style={{ color: primaryColor }}>J</span>A
            </h2>
          </div>
          <p style={{ color: '#888', fontSize: '14px', lineHeight: '1.8' }}>
            <strong>PT. KARYA JASA ARTA</strong><br />
            Menghadirkan efisiensi melalui program penyewaan printer tanpa biaya sewa perangkat. 
            Nikmati layanan pemeliharaan rutin secara cuma-cuma dengan dukungan pasokan toner 
            berkualitas yang memastikan kelancaran operasional setiap dokumen bisnis Anda.
          </p>
        </div>
        
        {/* KOLOM 2: QUICK LINKS */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '20px' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#888', fontSize: '14px', lineHeight: '2.5' }}>
            <li><a href="#home" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
            <li><a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>Our Services</a></li>
            <li><a href="#products" style={{ color: 'inherit', textDecoration: 'none' }}>Product Catalog</a></li>
            <li><a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li>
          </ul>
        </div>

        {/* KOLOM 3: FEATURED SERVICES */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '20px' }}>Featured Services</h4>
          <ul style={{ listStyle: 'none', padding: 0, color: '#888', fontSize: '14px', lineHeight: '2.5' }}>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Zero-Cost Printer Leasing
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Complimentary Maintenance
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> Premium Toner Supply
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> QR-Code Attendance Systems
            </li>
            <li>
              <span style={{ color: primaryColor, marginRight: '8px' }}>•</span> IT Managed Services
            </li>
          </ul>
        </div>

        {/* KOLOM 4: CONTACT INFO */}
        <div>
          <h4 style={{ color: '#fff', marginBottom: '20px' }}>Contact Us</h4>
          <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.8' }}>
            Jl. Swadaya Raya gg.H.Talab RT01 RW 05 no 87, RT.003/RW.005, Parung Serab, Kec. Ciledug, Kota Tangerang, Banten 15153<br /><br />
            <strong>Phone:</strong> +62 811 898 194<br />
            <strong>Email:</strong> Karyajasaarta@gmail.com
          </p>
        </div>
      </div>
      
      {/* BOTTOM BAR */}
      <div style={{ borderTop: '1px solid #222', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <p style={{ fontSize: '12px', color: '#555', margin: 0 }}>
          © 2026 PT. KARYA JASA ARTA. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '20px' }}>
           <a href="#" style={{ fontSize: '12px', color: '#555', textDecoration: 'none' }}>Privacy Policy</a>
           <a href="#" style={{ fontSize: '12px', color: '#555', textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}