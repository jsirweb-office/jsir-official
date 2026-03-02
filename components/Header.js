import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useAuth } from '../lib/AuthContext';
import { useLanguage } from '../lib/LanguageContext';
import styles from '../styles/Header.module.css';

export default function Header() {
  const router = useRouter();
  const { language, toggleLanguage, changeLanguage, t } = useLanguage();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [languageMenuMobileOpen, setLanguageMenuMobileOpen] = useState(false);
  const [gradientPosition, setGradientPosition] = useState(200);
  const navRef = useRef(null);
  const languageRef = useRef(null);
  const scrollPositionRef = useRef(0);

  const logoConfig = {
    width: 150,
    height: 100,
    top: 8,
    left: 20,
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    if (menuOpen) {
      scrollPositionRef.current = window.pageYOffset;
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollPositionRef.current}px`;
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollPositionRef.current);
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [menuOpen]);

  const toggleLanguageMenu = () => {
    setLanguageMenuOpen(!languageMenuOpen);
  };

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
    setLanguageMenuOpen(false);
    setLanguageMenuMobileOpen(false);
  };

  const toggleLanguageMenuMobile = () => {
    setLanguageMenuMobileOpen(!languageMenuMobileOpen);
  };

  const getLanguageLabel = (lang) => {
    const labels = {
      ja: '日本語',
      en: 'English',
      ko: '한국어',
      zh: '中文 (简体)'
    };
    return labels[lang] || '日本語';
  };

  const handleLogout = async () => {
    await logout();
  };

  useEffect(() => {
    const updateGradientPosition = () => {
      if (navRef.current) {
        const navElement = navRef.current;
        const firstLink = navElement.querySelector('a');
        if (firstLink) {
          const rect = firstLink.getBoundingClientRect();
          const position = rect.left - 100;
          setGradientPosition(Math.max(150, position));
        }
      }
    };

    updateGradientPosition();
    window.addEventListener('resize', updateGradientPosition);

    return () => window.removeEventListener('resize', updateGradientPosition);
  }, [language]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageRef.current && !languageRef.current.contains(event.target)) {
        setLanguageMenuOpen(false);
      }
    };

    if (languageMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [languageMenuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.logoImage} style={{
        position: 'absolute',
        left: `${logoConfig.left}px`,
        top: `${logoConfig.top}px`,
        width: `${logoConfig.width}px`,
        height: `${logoConfig.height}px`,
        zIndex: 1001,
      }}>
        <Link href="/">
          <Image
            src="/logo_jsir.webp"
            alt="日本生殖免疫学会"
            fill
            style={{ objectFit: 'contain' }}
            priority
          />
        </Link>
      </div>

      <div className={styles.topBar}>
        <div className={styles.topBarContainer}>
          <Link href="/" className={styles.logo}>
            <Image
              src="/images/logo.webp"
              alt="日本生殖免疫学会"
              width={200}
              height={40}
              style={{ objectFit: 'contain', height: '100%', width: '100%' }}
              priority
            />
          </Link>

          <div className={styles.topBarRight}>
            <div className={styles.languageSwitcher}>
              <button
                className={`${styles.langBtn} ${language === 'ja' ? styles.langBtnActive : ''}`}
                onClick={() => handleLanguageChange('ja')}
              >
                JP
              </button>
              <button
                className={`${styles.langBtn} ${language === 'en' ? styles.langBtnActive : ''}`}
                onClick={() => handleLanguageChange('en')}
              >
                EN
              </button>
              <button
                className={`${styles.langBtn} ${language === 'zh' ? styles.langBtnActive : ''}`}
                onClick={() => handleLanguageChange('zh')}
              >
                CN
              </button>
              <button
                className={`${styles.langBtn} ${language === 'ko' ? styles.langBtnActive : ''}`}
                onClick={() => handleLanguageChange('ko')}
              >
                KR
              </button>
            </div>
            {user ? (
              <button className={styles.logoutIconBtn} onClick={handleLogout}>
                <span className="material-symbols-outlined">logout</span>
                ログアウト
              </button>
            ) : (
              <button className={styles.loginBtn} onClick={() => window.location.href = '/membership/login'}>
                ログイン・ご入会
              </button>
            )}
          </div>

          <button className={styles.hamburger} onClick={toggleMenu}>
            <span className={menuOpen ? styles.open : ''}></span>
            <span className={menuOpen ? styles.open : ''}></span>
            <span className={menuOpen ? styles.open : ''}></span>
          </button>
        </div>
      </div>

      <div
        className={`${styles.navBar} ${menuOpen ? styles.navOpen : ''}`}
      >
        <nav ref={navRef} className={styles.nav}>
          <Link href="/greeting" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.greeting')}
          </Link>
          <Link href="/conference" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.conference')}
          </Link>
          <Link href="/awards" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.awards')}
          </Link>
          <Link href="/facilities" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.facilities')}
          </Link>
          <Link href="/embryologist" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.embryologist')}
          </Link>
          <Link href="/related" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.related')}
          </Link>
          <Link href="/about" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.about')}
          </Link>
          <Link href="/news" onClick={() => setMenuOpen(false)} className={styles.mobileNavLink}>
            {t('nav.news')}
          </Link>
          <button className={styles.mobileLoginBtn} onClick={() => { setMenuOpen(false); window.location.href = '/membership/login'; }}>
            ログイン・ご入会
          </button>
          <div className={styles.languageSwitcherMobile}>
            <button
              className={`${styles.languageBtn} ${language === 'ja' ? styles.active : ''}`}
              onClick={() => handleLanguageChange('ja')}
            >
              JP
            </button>
            <button
              className={`${styles.languageBtn} ${language === 'en' ? styles.active : ''}`}
              onClick={() => handleLanguageChange('en')}
            >
              US
            </button>
            <button
              className={`${styles.languageBtn} ${language === 'zh' ? styles.active : ''}`}
              onClick={() => handleLanguageChange('zh')}
            >
              CH
            </button>
            <button
              className={`${styles.languageBtn} ${language === 'ko' ? styles.active : ''}`}
              onClick={() => handleLanguageChange('ko')}
            >
              KR
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
