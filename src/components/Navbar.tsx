'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import styles from './navbar.module.css';

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    // Jika tidak berada di halaman utama (/), semua menu abu-abu (tidak ada yang aktif)
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const sections = ['beranda', 'perangkat', 'carakerja', 'manfaat'];
    
    const handleScroll = () => {
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Jika elemen sudah melewati atau menyentuh sedikit di bawah navbar (sekitar 150px)
          if (rect.top <= 150) {
            current = section;
          }
        }
      }
      
      // Jika scroll berada paling atas, aktifkan beranda
      if (window.scrollY < 100) {
        current = 'beranda';
      }

      if (current) {
        setActiveSection(current);
      }
    };

    // Jalankan sekali saat komponen dimuat
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const getLinkClass = (sectionId: string) => {
    if (pathname !== '/') return `${styles.navLink} ${styles.inactive}`;
    return `${styles.navLink} ${activeSection === sectionId ? styles.active : ''}`;
  };

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        Aquaviska
      </Link>
      
      <div className={styles.navLinks}>
        <Link href="/#beranda" className={getLinkClass('beranda')}>
          Beranda
        </Link>
        <Link href="/#perangkat" className={getLinkClass('perangkat')}>
          Perangkat
        </Link>
        <Link href="/#carakerja" className={getLinkClass('carakerja')}>
          Cara Kerja
        </Link>
        <Link href="/#manfaat" className={getLinkClass('manfaat')}>
          Manfaat
        </Link>
      </div>

      <Link href="/dashboard" className={styles.navButton}>
        Ke Dashboard
      </Link>
    </nav>
  );
}
