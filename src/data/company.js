// Sumber data tunggal untuk isi web yang berasal dari Company Profile PT Karya Jasa Arta.
// Ubah isi di file ini, maka semua bagian web yang memakainya ikut berubah.

export const company = {
  name: 'PT Karya Jasa Arta',
  shortName: 'KJA',
  foundedYear: 2007,
};

export const businessLines = [
  {
    title: 'Computer Equipment',
    desc: 'Penyediaan printer berbagai merek dan tipe sesuai kebutuhan pelanggan.',
  },
  {
    title: 'Maintenance',
    desc: 'Jasa pemeliharaan dan dukungan teknis dengan tenaga kerja berpengalaman.',
  },
  {
    title: 'Printer Supplies',
    desc: 'Kebutuhan refill printer untuk mendukung aktivitas operasional pelanggan.',
  },
  {
    title: 'Remanufacture Toner',
    desc: 'Solusi toner remanufacture untuk kebutuhan operasional printer.',
  },
];

export const vision =
  'Menjadi penyedia barang dan jasa komputer dan printer yang teruji serta dipercaya pelanggan.';

export const mission =
  'Menguasai perkembangan teknologi melalui pengetahuan dan kecanggihan, serta mengutamakan kepuasan pelanggan sebagai mitra usaha.';

// Hapus baris yang tidak ingin ditampilkan secara publik.
// Catatan: di company profile tertulis "NPMP"; di sini saya tulis "NPWP" (format nomornya sesuai NPWP). Mohon dicek.
export const legalDocs = [
  { label: 'Akta Pendirian', value: 'No. 8 tanggal 25 April 2007', note: 'Notaris Uus Sumirat, S.H.' },
  { label: 'Akta Perubahan', value: 'No. 157 tanggal 29 Juni 2022', note: 'Notaris Subriadi, S.H.' },
  {
    label: 'SK Menteri Hukum dan HAM RI',
    value: 'No. AHU-0124412.AH.01.11 Tahun 2022',
    note: 'Tanggal 30 Juni 2022',
  },
  { label: 'NPWP', value: '02.623.132.4-013.000', note: '' },
  { label: 'NIB', value: '9120207842477', note: 'Nomor Induk Berusaha' },
];

export const customers = {
  group: 'Siloam Hospitals',
  sites: [
    'Siloam Hospitals Head Office',
    'Siloam Hospitals Lippo Village',
    'Rumah Sakit Umum Siloam',
    'Siloam Hospitals Kebon Jeruk',
    'Siloam Hospitals Semanggi',
    'Siloam Hospitals Lippo Cikarang',
    'Siloam Hospitals Purwakarta',
    'Siloam Hospitals Bekasi Timur',
    'Siloam Hospitals Cirebon',
    'Siloam Hospitals TB Simatupang',
    'Siloam Hospitals Jantung Diagram',
    'Siloam Hospitals Bangka',
    'Siloam Hospitals Kupang',
    'Siloam Hospitals Ambon',
    'Siloam Hospitals Buton',
    'Siloam Hospitals Banjarmasin',
    'Siloam Hospitals Surabaya',
    'Siloam Hospitals Bogor',
    'Siloam Hospitals Yogyakarta',
  ],
};

// Data kontak. Ubah di sini, maka Contact, Footer, tombol WhatsApp, dan tombol produk ikut berubah.
export const contact = {
  address:
    'Jl. Swadaya Raya gg.H.Talab RT01 RW 05 no 87, RT.003/RW.005, Parung Serab, Kec. Ciledug, Kota Tangerang, Banten 15153',
  phoneDisplay: '+62 811 898 194',
  phoneTel: '+62811898194',
  whatsappNumber: '62811898194',

  // Email resmi yang direncanakan: karyajasaarta@kjarta.com (belum dibuat).
  // Sementara masih memakai Gmail. Ganti baris ini setelah email baru aktif.
  email: 'karyajasaarta@kjarta.com',

  // Alamat form dari Formspree, contoh: 'https://formspree.io/f/abcdwxyz'.
  // Selama kosong, form memakai cara lama (membuka aplikasi email di perangkat pengunjung).
  formEndpoint: 'https://formspree.io/f/mgaajarj',

  // Isi dengan '/nama-file.pdf' (file di folder public) setelah Company Profile diperbarui.
  // Selama kosong, tombol unduh tidak ditampilkan.
  companyProfileUrl: 'Company Profile PT Karya Jasa Arta.pdf',
};

export function whatsappLink(message = '') {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
