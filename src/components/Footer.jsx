import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.inner}>
          <p className={styles.logo}>⌂ NestFinder</p>
          <p className={styles.copy}>© 2024 NestFinder. Built with React + Vite.</p>
        </div>
      </div>
    </footer>
  );
}
