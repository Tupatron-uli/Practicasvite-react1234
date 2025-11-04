import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Mi Sitio</p>
      <div className={styles.socialLinks}>
        <a href="#">Facebook</a>
        <a href="#">Twitter</a>
      </div>
    </footer>
  );
}
