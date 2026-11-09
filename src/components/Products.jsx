import React, { useState } from 'react';
import { whatsappLink } from '../data/company';

export default function Products() {
  const primaryColor = '#e86c14';

  // Filter merk untuk katalog toner
  const [activeBrand, setActiveBrand] = useState('Semua');

  // Gambar disimpan di folder: frontend/public/products/
  // Di kode cukup ditulis '/products/nama-file.jpg' (tanpa kata "public")
  const printers = [
    {
      name: 'Canon imageCLASS MF244dw',
      label: 'Canon · Laser Monokrom',
      specs: ['Print, Copy, Scan', 'Duplex Otomatis', 'Wireless (Wi-Fi)'],
      img: '/products/printer-canon-mf244dw.jpg',
    },
    {
      name: 'Canon imageCLASS MF643Cdw',
      label: 'Canon · Laser Warna',
      specs: ['Print, Copy, Scan', 'Cetak Warna', 'Duplex Otomatis'],
      img: '/products/printer-canon-mf643cdw.jpg',
    },
    {
      name: 'HP LaserJet Pro 400 M425dw',
      label: 'HP · Laser Monokrom',
      specs: ['Multifungsi (MFP)', 'Duplex Otomatis', 'Wireless (Wi-Fi)'],
      img: '/products/printer-hp-m425dw.jpg',
    },
    {
      name: 'HP LaserJet Pro MFP M426fdw',
      label: 'HP · Laser Monokrom',
      specs: ['Print, Copy, Scan, Fax', 'Duplex Otomatis', 'Wireless (Wi-Fi)'],
      img: '/products/printer-hp-m426fdw.jpg',
    },
  ];

  const toners = [
    {
      name: 'Toner Cartridge CE280A',
      brand: 'HP',
      note: '',
      img: '/products/toner-ce280a.jpg',
    },
    {
      name: 'Toner Cartridge CRG-054 / CF500A',
      brand: 'Canon',
      note: 'Black',
      img: '/products/toner-crg054-black.jpg',
    },
    {
      name: 'Toner Cartridge CRG-054 / CF501A',
      brand: 'Canon',
      note: 'Cyan',
      img: '/products/toner-crg054-cyan.jpg',
    },
    {
      name: 'Toner Cartridge CRG-054 / CF502A',
      brand: 'Canon',
      note: 'Yellow',
      img: '/products/toner-crg054-yellow.jpg',
    },
    {
      name: 'Toner Cartridge CRG-054 / CF503A',
      brand: 'Canon',
      note: 'Magenta',
      img: '/products/toner-crg054-magenta.jpg',
    },
    {
      name: 'Toner Cartridge CRG-337',
      brand: 'Canon',
      note: '',
      img: '/products/toner-crg337.jpg',
    },
  ];

  const tonerBrands = ['Semua', 'Canon', 'HP'];

  const filteredToners =
    activeBrand === 'Semua'
      ? toners
      : toners.filter((t) => t.brand === activeBrand);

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

      {/* PRINTER GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '80px',
        }}
      >
        {printers.map((p) => (
          <div
            className="product-card"
            key={p.name}
            style={{
              background: '#fff',
              borderRadius: '25px',
              padding: '25px',
              border: '1px solid #eee',
              transition: '0.3s',
            }}
          >
            <div style={{ fontSize: '11px', color: primaryColor, fontWeight: '700', marginBottom: '10px' }}>
              {p.label}
            </div>
            <img
              src={p.img}
              alt={p.name}
              loading="lazy"
              style={{ width: '100%', borderRadius: '15px', marginBottom: '20px' }}
            />
            <h4 style={{ fontSize: '1.2rem', marginBottom: '15px' }}>{p.name}</h4>
            <ul style={{ padding: 0, listStyle: 'none', marginBottom: '20px', textAlign: 'left' }}>
              {p.specs.map((s) => (
                <li key={s} style={{ fontSize: '13px', color: '#666', marginBottom: '5px' }}>
                  • {s}
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(`Halo PT KJA, saya tertarik dengan ${p.name}. Mohon info leasing dan syaratnya.`)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                boxSizing: 'border-box',
                width: '100%',
                padding: '12px',
                borderRadius: '10px',
                background: '#111',
                color: '#fff',
                textAlign: 'center',
                textDecoration: 'none',
                fontSize: '14px',
              }}
            >
              Tanya Leasing via WhatsApp
            </a>
          </div>
        ))}
      </div>

      {/* TONER CATALOG SECTION */}
      <div
        style={{
          background: '#080808',
          borderRadius: '30px',
          padding: '50px',
          color: '#fff',
          textAlign: 'center',
        }}
      >
        <h3>Premium Toner Catalog</h3>
        <p style={{ color: '#aaa', marginBottom: '30px' }}>
          Tersedia lebih dari 15+ jenis toner STMC Certified untuk berbagai tipe mesin.
        </p>

        {/* Filter Merk */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {tonerBrands.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              style={{
                padding: '10px 20px',
                borderRadius: '50px',
                background: activeBrand === brand ? primaryColor : 'transparent',
                color: '#fff',
                border: `1px solid ${activeBrand === brand ? primaryColor : '#333'}`,
                cursor: 'pointer',
              }}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* List Toner */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '15px',
            textAlign: 'left',
          }}
        >
          {filteredToners.map((t) => (
            <div
              key={t.name}
              style={{
                padding: '15px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <img
                src={t.img}
                alt={t.name}
                loading="lazy"
                style={{
                  width: '56px',
                  height: '56px',
                  objectFit: 'contain',
                  background: '#fff',
                  borderRadius: '8px',
                  padding: '4px',
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>{t.name}</div>
                <div style={{ fontSize: '11px', color: '#777' }}>
                  {t.brand}
                  {t.note ? ` · ${t.note}` : ''}
                </div>
                <a
                  href={whatsappLink(`Halo PT KJA, saya ingin menanyakan harga ${t.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '11px', color: primaryColor, fontWeight: '700', textDecoration: 'none' }}
                >
                  Tanya harga
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
