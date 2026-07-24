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
        <div className={styles.heroBadgeTop}>Pioneering Precision Aquaculture</div>
        <h1 className={styles.heroTitle}>
          Teknologi &<br />
          <span className={styles.heroTitleHighlight}>Keunggulan</span> Kami
        </h1>
        <p className={styles.heroSubtitle}>
          Solusi IoT end-to-end yang memberdayakan petambak dengan data real-time, memastikan ekosistem air yang optimal untuk pertumbuhan maksimal dan risiko minimal.
        </p>
        <div className={styles.heroButtons}>
          <a href="#" className={styles.btnPrimary}>
            Eksplorasi Perangkat
          </a>
          <Link href="/dashboard" className={styles.btnSecondary}>
            Lihat Dashboard
          </Link>
        </div>
      </div>
      <div className={styles.heroImageContainer}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px', height: '400px', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
          <Image
            src="/image/hero_sensor.png"
            alt="Ilustrasi Sensor Aquaviska"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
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
        <p className={styles.sectionSubtitle}>Sistem modular kami mencakup rangkaian sensor tingkat industri yang dirancang untuk kondisi perairan yang menantang.</p>
      </div>
      <div className={styles.featuresLayout}>
        {/* Left Column */}
        <div className={styles.featuresLeft}>
          <div className={styles.featuresLeftHeader}>
            <div className={styles.featuresLeftHeaderIcon}><CogIcon width={24} /></div>
            <div>
              <h3>Multi-Parameter Probes</h3>
              <p>Pemantauan simultan parameter vital air dengan kalibrasi otomatis.</p>
            </div>
          </div>
          
          <div className={styles.featuresSubGrid}>
            <div className={styles.subFeatureCard}>
              <div className={styles.subFeatureHeader}>
                <BeakerIcon width={20} />
                <h4>Derajat Keasaman (pH)</h4>
              </div>
              <p className={styles.subFeatureDesc}>Sensitivitas ±0.01 pH untuk deteksi dini ketidakseimbangan kimia.</p>
            </div>
            <div className={styles.subFeatureCard}>
              <div className={styles.subFeatureHeader}>
                <SparklesIcon width={20} />
                <h4>Dissolved Oxygen (DO)</h4>
              </div>
              <p className={styles.subFeatureDesc}>Memastikan pasokan oksigen kritis bagi biota laut tetap terjaga.</p>
            </div>
            <div className={styles.subFeatureCard}>
              <div className={styles.subFeatureHeader}>
                <BeakerIcon width={20} />
                <h4>TDS & Salinitas</h4>
              </div>
              <p className={styles.subFeatureDesc}>Memantau kandungan padatan terlarut dengan akurasi digital.</p>
            </div>
            <div className={styles.subFeatureCard}>
              <div className={styles.subFeatureHeader}>
                <FireIcon width={20} />
                <h4>Suhu & Turbidity</h4>
              </div>
              <p className={styles.subFeatureDesc}>Sensor suhu presisi dan pengukur kejernihan air (keruh).</p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.featuresRight}>
          <SunIcon className={styles.featuresRightIcon} />
          <h3>Solar-Powered Autonomy</h3>
          <p>
            Uptime 24/7 tanpa infrastruktur listrik eksternal. Perangkat mengisi daya di
            siang hari untuk operasi sepanjang malam.
          </p>
          <div className={styles.featuresRightBadge}>
            <CheckCircleIcon width={16} />
            Baterai Cadangan 48 Jam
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
        <div style={{ position: 'relative', width: '100%', height: '300px', borderRadius: '12px', overflow: 'hidden' }}>
          <Image
            src="/image/cloud_connectivity.png"
            alt="Visualisasi Konektivitas Cloud"
            fill
            style={{ objectFit: 'cover' }}
          />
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
        <div className={styles.timelineLine}></div>
        <div className={styles.stepCard}>
          <div className={styles.stepIconWrapper}>
            <MapPinIcon />
          </div>
          <div className={styles.stepLabel}>LANGKAH 1</div>
          <h3 className={styles.stepTitle}>Pasang & Lupakan</h3>
          <p className={styles.stepDesc}>Deployment mandiri. Tempatkan pelampung di area tambak dan sistem menyala secara otomatis.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIconWrapper}>
            <CpuChipIcon />
          </div>
          <div className={styles.stepLabel}>LANGKAH 2</div>
          <h3 className={styles.stepTitle}>Sensor Bekerja Cerdas</h3>
          <p className={styles.stepDesc}>Perangkat memantau kondisi air secara live dan mengirim data nirkabel ke sistem cloud.</p>
        </div>
        <div className={styles.stepCard}>
          <div className={styles.stepIconWrapper}>
            <CloudArrowUpIcon />
          </div>
          <div className={styles.stepLabel}>LANGKAH 3</div>
          <h3 className={styles.stepTitle}>Notifikasi & Tindakan</h3>
          <p className={styles.stepDesc}>Terima alert via WhatsApp dan App jika parameter berada di luar batas aman.</p>
        </div>
      </div>
    </div>
  );
}

function WhyUs() {
  return (
    <div id="manfaat" className={styles.whyUsSection}>
      <div className={styles.whyUsImage}>
        <Image
          src="/image/pond_landscape.png"
          alt="Pemandangan Tambak"
          fill
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.whyUsQuoteBox}>
          <p className={styles.whyUsQuoteText}>
            "Dengan Aquaviska, kami mengurangi kematian bibit hingga 40% di musim pertama."
          </p>
          <div className={styles.whyUsQuoteAuthor}>
            <div className={styles.authorAvatar}></div>
            — Pak Ahmad, Petambak Rowo Jombor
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
      <h2 className={styles.ctaTitle}>Siap Mengoptimalkan Hasil Panen Anda?</h2>
      <p className={styles.ctaSubtitle}>
        Konsultasikan kebutuhan teknologi tambak Anda dengan tim ahli kami secara gratis.
      </p>
      <div className={styles.ctaButtons}>
        <Link href="/contact" className={styles.btnPrimaryLight}>
          Konsultasi Sekarang
        </Link>
        <Link href="/sales" className={styles.btnSecondaryLight}>
          Hubungi Penjualan
        </Link>
      </div>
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
            Precise IoT for Aquaculture. Memberdayakan industri perikanan dengan teknologi sensor mutakhir.
          </p>
        </div>
        
        <div>
          <h4 className={styles.footerTitle}>Navigasi Cepat</h4>
          <ul className={styles.footerLinks}>
            <li><a href="#beranda">Beranda</a></li>
            <li><a href="#perangkat">Perangkat</a></li>
            <li><a href="#carakerja">Cara Kerja</a></li>
            <li><a href="#manfaat">Manfaat</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className={styles.footerTitle}>Kontak Kami</h4>
          <div className={styles.footerContact}>
            <div style={{display:'flex', gap:'8px', alignItems:'center'}}><EnvelopeIcon width={16}/> contact@aquaviska.com</div>
            <div style={{display:'flex', gap:'8px', alignItems:'center'}}><MapPinIcon width={16}/> Jakarta, Indonesia</div>
          </div>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        © 2026 Aquaviska. All rights reserved. Precise IoT for Aquaculture.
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
