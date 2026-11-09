import React, { useState } from 'react';
import { contact, whatsappLink } from '../data/company';

const emptyForm = { name: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  // Cara lama: membuka aplikasi email di perangkat pengunjung.
  // Dipakai hanya selama contact.formEndpoint di company.js masih kosong.
  const sendViaMailto = () => {
    const subjek = encodeURIComponent(`Inquiry - ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail Pengirim: ${formData.email}\nTelepon: ${formData.phone}\n\nPesan:\n${formData.message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subjek}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot) return; // kolom jebakan terisi: kemungkinan bot

    if (!contact.formEndpoint) {
      sendViaMailto();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formData, _subject: `Inquiry website - ${formData.name}` }),
      });
      if (res.ok) {
        setStatus('success');
        setFormData(emptyForm);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section" id="contact" style={{ background: '#0a0a0a', color: '#fff' }}>
      <div className="section-header">
        <h2 style={{ color: '#fff' }}>Official Contact</h2>
        <p style={{ color: '#888' }}>Punya pertanyaan spesifik atau kebutuhan kontrak besar? Hubungi kami di sini.</p>
      </div>

      <div className="contact-wrapper">
        {/* FORM */}
        <div className="contact-form" style={{ background: '#151515', border: '1px solid #222', padding: '30px', borderRadius: '15px' }}>
          <h3 style={{ marginBottom: '20px', color: '#e86c14' }}>Inquiry Form</h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input
              type="text"
              name="name"
              placeholder="Nama Lengkap / Perusahaan"
              className="contact-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Kantor"
              className="contact-input"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Nomor Telepon / WhatsApp (opsional)"
              className="contact-input"
              value={formData.phone}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Ceritakan kebutuhan rental/perbaikan Anda..."
              rows="5"
              className="contact-input"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            {/* Kolom jebakan untuk bot: disembunyikan dari pengunjung */}
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', height: 0, width: 0, opacity: 0 }}
            />

            <button
              type="submit"
              className="btn-primary"
              disabled={status === 'sending'}
              style={{ width: '100%', cursor: status === 'sending' ? 'wait' : 'pointer', opacity: status === 'sending' ? 0.7 : 1 }}
            >
              {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan Resmi'}
            </button>

            {status === 'success' && (
              <p role="status" style={{ margin: 0, color: '#4ade80', fontSize: '14px', lineHeight: '1.6' }}>
                Terima kasih, pesan Anda sudah terkirim. Tim kami akan segera menghubungi Anda.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" style={{ margin: 0, color: '#ff4d4d', fontSize: '14px', lineHeight: '1.6' }}>
                Pesan belum terkirim. Silakan coba lagi, atau hubungi kami langsung lewat{' '}
                <a
                  href={whatsappLink('Halo PT. KJA, saya ingin menyampaikan kebutuhan printer/komputer.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#e86c14', fontWeight: '700' }}
                >
                  WhatsApp
                </a>
                .
              </p>
            )}
          </form>
        </div>

        {/* DETAIL KONTAK */}
        <div className="contact-details">
          <div className="info-card">
            <h3 style={{ color: '#e86c14', marginBottom: '15px' }}>Visit Our Office</h3>
            <p style={{ fontSize: '14px', color: '#ccc', lineHeight: '1.6' }}>
              <strong>Alamat:</strong><br />
              {contact.address}
            </p>

            <p style={{ fontSize: '14px', color: '#ccc', lineHeight: '1.8', marginTop: '15px' }}>
              <strong>Telepon / WhatsApp:</strong><br />
              <a href={`tel:${contact.phoneTel}`} style={{ color: '#fff', textDecoration: 'none' }}>
                {contact.phoneDisplay}
              </a>
              <br />
              <strong>Email:</strong><br />
              <a href={`mailto:${contact.email}`} style={{ color: '#fff', textDecoration: 'none' }}>
                {contact.email}
              </a>
            </p>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '15px' }}>
              <a
                href={whatsappLink('Halo PT. KJA, saya ingin bertanya mengenai layanan printer/komputer.')}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '10px 18px',
                  background: '#25d366',
                  color: '#fff',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '700',
                  textDecoration: 'none',
                }}
              >
                Chat via WhatsApp
              </a>
              {contact.companyProfileUrl ? (
                <a
                  href={contact.companyProfileUrl}
                  download
                  style={{
                    padding: '10px 18px',
                    border: '1px solid #444',
                    color: '#fff',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '700',
                    textDecoration: 'none',
                  }}
                >
                  Unduh Company Profile
                </a>
              ) : null}
            </div>

            <div style={{ fontSize: '14px', color: '#ccc', marginTop: '20px' }}>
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
