import Link from 'next/link';
import Image from 'next/image';
import styles from './landing.module.css';
import {
  BeakerIcon,
  EyeDropperIcon,
  SparklesIcon,
  FireIcon,
  SunIcon,
  CloudArrowUpIcon,
  DevicePhoneMobileIcon,
  ChartBarIcon,
  CogIcon,
  CpuChipIcon,
  CheckCircleIcon,
  MapPinIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

import Navbar from '@/components/Navbar';

function Hero() {
  return (
    <div id="beranda" className={styles.heroSection}>
      <div className={styles.heroContent}>
        <div className={styles.heroBadge}>Terobosan IoT Perikanan 2026</div>
        <h1 className={styles.heroTitle}>
          Pantau Tambak Cerdas,<br />
          <span className={styles.heroTitleHighlight}>Keunggulan</span> Kami
        </h1>
        <p className={styles.heroSubtitle}>
          Solusi IoT end-to-end yang memberdayakan petambak dengan data real-time,
          memastikan ekosistem air yang optimal untuk produktivitas hasil panen
          dan pertumbuhan bisnis yang berkelanjutan.
        </p>
        <div className={styles.heroButtons}>
          <Link href="/dashboard" className={styles.btnPrimary}>
            Lihat Dashboard Live
          </Link>
          <a href="#carakerja" className={styles.btnSecondary}>
            Pelajari Cara Kerja
          </a>
        </div>
      </div>
      <div className={styles.heroImageContainer}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px', height: '400px', background: '#f8fafc', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
            [Ilustrasi Sensor Aquaviska]
          </div>
        </div>
      </div>
    </div>
  );
}

function Features() {
  return (
    <div id="perangkat" className={styles.featuresSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Sensor Presisi Tinggi</h2>
        <p className={styles.sectionSubtitle}>
          Sistem modular kami mencakup rangkaian sensor tingkat industri untuk mengukur
          parameter krusial budidaya air.
        </p>
      </div>
      <div className={styles.featuresGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}><BeakerIcon width={24} /></div>
          <h3 className={styles.featureTitle}>pH & Suhu Presisi</h3>
          <p className={styles.featureDesc}>
            Sensor elektroda kaca anti-fouling untuk pH, digabungkan dengan probe
            termistor digital dengan akurasi hingga ±0.1°C.
          </p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}><SparklesIcon width={24} /></div>
          <h3 className={styles.featureTitle}>Multi-Parameter Probes</h3>
          <p className={styles.featureDesc}>
            Ukur Oksigen Terlarut (DO), Total Dissolved Solids (TDS), dan Kekeruhan secara
            bersamaan menggunakan satu alat modular ringkas yang hemat daya.
          </p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}><SunIcon width={24} /></div>
          <h3 className={styles.featureTitle}>Solar-Powered Autonomy</h3>
          <p className={styles.featureDesc}>
            Uptime 24/7 tanpa infrastruktur listrik. Dilengkapi panel surya 50W dan
            baterai LiFePO4 yang awet hingga bertahun-tahun di kondisi ekstrem.
          </p>
          <div style={{ marginTop: '16px' }}>
            <span className={`${styles.heroBadge} ${styles.badgeGreen}`} style={{ marginBottom: 0, fontSize: '11px' }}>
              Baterai Cadangan 48 Jam
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Connectivity() {
  return (
    <div className={styles.connectivitySection}>
      <div className={styles.connContent}>
        <div className={styles.featureIcon}><CloudArrowUpIcon width={24} /></div>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'left', marginBottom: '16px' }}>Cloud & Mobile Connectivity</h2>
        <p className={styles.sectionSubtitle} style={{ textAlign: 'left', marginLeft: 0 }}>
          Akses dashboard pemantauan dari mana saja. Data dikirimkan secara aman melalui
          jaringan LoRaWAN atau GSM, memastikan koneksi stabil di area terpencil sekalipun.
        </p>
        <ul className={styles.connList}>
          <li><CheckCircleIcon width={20} /> Transmisi Data Real-time</li>
          <li><CheckCircleIcon width={20} /> Penyimpanan Cloud Terenkripsi</li>
          <li><CheckCircleIcon width={20} /> Sistem Notifikasi & Peringatan Otomatis</li>
        </ul>
      </div>
      <div className={styles.connImage}>
        <div style={{ width: '100%', height: '300px', background: '#f1f5f9', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
          [Visualisasi Konektivitas Cloud]
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <div id="carakerja" className={styles.howItWorksSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Cara Kerja Aquaviska</h2>
        <p className={styles.sectionSubtitle}>Sederhana untuk dipasang, cerdas untuk dioperasikan.</p>
      </div>
      <div className={styles.stepsGrid}>
        <div className={styles.stepCard}>
          <div className={styles.stepLabel}>LANGKAH 1</div>
          <h3 className={styles.stepTitle}>Pasang & Lupakan</h3>
          <p className={styles.stepDesc}>Deployment mandiri. Tempatkan pelampung sensor di area tambak dan nyalakan perangkat tanpa perlu konfigurasi rumit.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepLabel}>LANGKAH 2</div>
          <h3 className={styles.stepTitle}>Transmisi Otomatis</h3>
          <p className={styles.stepDesc}>Sistem secara otomatis mengumpulkan data per menit dan mengirimkannya ke cloud lewat jaringan nirkabel.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepLabel}>LANGKAH 3</div>
          <h3 className={styles.stepTitle}>Aksi Berbasis Data</h3>
          <p className={styles.stepDesc}>Terima notifikasi via WhatsApp/App/Email jika parameter berada di luar batas aman. Ambil tindakan dengan cepat dan sigap.</p>
        </div>
      </div>
    </div>
  );
}

function WhyUs() {
  return (
    <div id="manfaat" className={styles.whyUsSection}>
      <div className={styles.whyUsImage}>
        <div style={{ position: 'absolute', inset: 0, background: '#cbd5e1' }}></div>
        <div className={styles.whyUsQuote}>
          <p className={styles.whyUsQuoteText}>
            "Sejak pakai sistem cerdas ini, rasio kematian udang kami turun drastis
            hingga 40% dan panen lebih stabil."
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#94a3b8' }}></div>
            <div className={styles.whyUsQuoteAuthor}>— Pak Ahmad, Petambak Rowo Jombor</div>
          </div>
        </div>
      </div>
      
      <div className={styles.whyUsList}>
        <h2 className={styles.sectionTitle} style={{ textAlign: 'left', marginBottom: '40px' }}>Mengapa Memilih Kami?</h2>
        
        <div className={styles.whyUsItem}>
          <div className={styles.whyUsItemIcon}><ChartBarIcon width={28} /></div>
          <div>
            <h3>Efisiensi Operasional</h3>
            <p>Hemat waktu, kurangi biaya bahan kimia, dan optimalkan penggunaan aerator
            dengan data real-time, bukan perkiraan.</p>
          </div>
        </div>
        
        <div className={styles.whyUsItem}>
          <div className={styles.whyUsItemIcon}><FireIcon width={28} /></div>
          <div>
            <h3>Pencegahan Dini</h3>
            <p>Hindari kerugian mendadak (wabah penyakit, anoxia) melalui sistem peringatan
            awal yang responsif 24/7 sebelum masalah meluas.</p>
          </div>
        </div>
        
        <div className={styles.whyUsItem}>
          <div className={styles.whyUsItemIcon}><CpuChipIcon width={28} /></div>
          <div>
            <h3>Data untuk Keputusan Bisnis</h3>
            <p>Gunakan data historis untuk memprediksi hasil panen dan merencanakan siklus budidaya yang lebih menguntungkan secara stabil.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CTA() {
  return (
    <div className={styles.ctaSection}>
      <h2>Siap Mengoptimalkan Hasil Panen Anda?</h2>
      <p>
        Bergabunglah dengan petambak modern lainnya yang telah mentransformasi
        kualitas tambak mereka dengan teknologi data Aquaviska.
      </p>
      <Link href="/dashboard" className={styles.btnPrimaryLight}>
        Lihat Demo Dashboard Sekarang
      </Link>
    </div>
  );
}

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <div className={styles.footerLogo}>Aquaviska</div>
          <p className={styles.footerDesc}>
            Precise IoT for Aquaculture. Membawa presisi dan teknologi mutakhir ke
            industri perikanan dengan solusi IoT sensor cerdas.
          </p>
        </div>
        
        <div className={styles.footerCol}>
          <h4>Navigasi Cepat</h4>
          <ul>
            <li><a href="#beranda">Beranda</a></li>
            <li><a href="#perangkat">Perangkat</a></li>
            <li><a href="#carakerja">Cara Kerja</a></li>
            <li><a href="#manfaat">Manfaat</a></li>
          </ul>
        </div>
        
        <div className={styles.footerCol}>
          <h4>Kontak Kami</h4>
          <ul>
            <li><a href="#"><EnvelopeIcon width={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} /> aquaviska2026@gmail.com</a></li>
            <li><a href="#"><MapPinIcon width={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }} /> Surakarta, Indonesia</a></li>
          </ul>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        © {new Date().getFullYear()} Aquaviska. Hak Cipta Dilindungi. By AquaViska.
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className={styles.landingPage}>
      <Navbar />
      <Hero />
      <Features />
      <Connectivity />
      <HowItWorks />
      <WhyUs />
      <CTA />
      <Footer />
    </div>
  );
}
