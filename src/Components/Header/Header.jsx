
import { useState } from 'react';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <span className={styles.logo}>MaisFlix</span>
      
      {/* Menu Desktop */}
      <nav className={styles.nav}>
        <a href="#">Home</a>
        <a href="#" className={styles.desktopOnly}>Assistir</a>
      </nav>

      {/* Botão Hambúrguer Mobile */}
      <button 
        className={`${styles.menuToggle} ${isMenuOpen ? styles.active : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span className={styles.hamburger}></span>
        <span className={styles.hamburger}></span>
        <span className={styles.hamburger}></span>
      </button>

      {/* Menu Mobile */}
      <nav className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`}>
        <a href="#" onClick={toggleMenu}>Home</a>
        <a href="#" onClick={toggleMenu}>Assistir</a>
      </nav>
    </header>
  );
};

export default Header;
