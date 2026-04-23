import React, { useState } from 'react';

export default function Contact() {
  // 1. State untuk menangkap input dari form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // 2. Fungsi untuk menangani perubahan input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Fungsi utama untuk mengirim ke Gmail
  const handleSendEmail = (e) => {
    e.preventDefault();
    
    const emailTujuan = "Karyajasaarta@gmail.com";
    const subjek = `Inquiry - ${formData.name}`;
    const body = `Nama: ${formData.name}%0D%0AEmail Pengirim: ${formData.email}%0D%0A%0D%0APesan:%0D%0A${formData.message}`;

    // Membuka aplikasi email default (Gmail)
    window.location.href = `mailto:${emailTujuan}?subject=${subjek}&body=${body}`;
  };

  return (
    <section className="section" id="contact" style={{ background: '#0a0a0a', color: '#fff' }}>
      <div className="section-header">
        <h2 style={{ color: '#fff' }}>Official Contact</h2>
        <p style={{ color: '#888' }}>Punya pertanyaan spesifik atau kebutuhan kontrak besar? Hubungi kami di sini.</p>
      </div>

      <div className="contact-wrapper">
        {/* FORMULIR UNTUK KLIEN KORPORAT */}
        <div className="contact-form" style={{ background: '#151515', border: '1px solid #222', padding: '30px', borderRadius: '15px' }}>
          <h3 style={{ marginBottom: '20px', color: '#e86c14' }}>Inquiry Form</h3>
          
          <form onSubmit={handleSendEmail} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="text" 
              name="name"
              placeholder="Nama Lengkap / Perusahaan" 
              className="contact-input" 
              onChange={handleChange}
              required
            />
            <input 
              type="email" 
              name="email"
              placeholder="Email Kantor" 
              className="contact-input" 
              onChange={handleChange}
              required
            />
            <textarea 
              name="message"
              placeholder="Ceritakan kebutuhan rental/perbaikan Anda..." 
              rows="5" 
              className="contact-input"
              onChange={handleChange}
              required
            ></textarea>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', cursor: 'pointer' }}>
              Kirim Pesan Resmi
            </button>
          </form>
        </div>

        {/* DETAIL INFO KANTOR */}
        <div className="contact-details">
          <div className="info-card">
            <h3 style={{ color: '#e86c14', marginBottom: '15px' }}>Visit Our Office</h3>
            <p style={{ fontSize: '14px', color: '#ccc', lineHeight: '1.6' }}>
              <strong>Alamat:</strong><br />
              Jl. Swadaya Raya gg.H.Talab RT01 RW 05 no 87, RT.003/RW.005, Parung Serab, Kec. Ciledug, Kota Tangerang, Banten 15153
            </p>
            
            <div style={{ fontSize: '14px', color: '#ccc', marginTop: '15px' }}>
              <strong>Jam Operasional:</strong><br />
              <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '250px', marginTop: '5px' }}>
                <span>Senin - Jumat</span>
                <span>08:00 - 16:30</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '250px' }}>
                <span>Sabtu</span>
                <span>08:00 - 12:00</span>
              </div>
              <div style={{ color: '#ff4d4d', fontSize: '12px', marginTop: '5px' }}>
                *Minggu & Hari Libur Nasional Tutup
              </div>
            </div>
            
            {/* PETA INTERAKTIF */}
            <div style={{ marginTop: '20px', width: '100%', height: '250px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #333' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2736173514083!2d106.70321287413063!3d-6.22761016098638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fa090b830739%3A0xc07813a48e7e1b9b!2sJl.%20Swadaya%20Raya%2C%20Parung%20Serab%2C%20Kec.%20Ciledug%2C%20Kota%20Tangerang%2C%20Banten!5e0!3m2!1sid!2sid!4v1714000000000!5m2!1sid!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi PT Karyajasa Arta"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}