import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1>Mi Sitio</h1>
        <nav>
          <a href="#">Inicio</a> | <a href="#">Contacto</a>
        </nav>
      </div>
    </header>
  );
}
