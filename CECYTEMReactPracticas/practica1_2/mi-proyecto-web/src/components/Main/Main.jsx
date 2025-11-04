import styles from './Main.module.css';

export function Main() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h2>Bienvenido a mi página</h2>
        <p>Esta es una práctica de maquetación con CSS Modules.</p>
      </section>

      <div className={styles.grid}>
        <article className={styles.card}>
          <h3>Artículo 1</h3>
          <p>Contenido del primer artículo.</p>
        </article>
        <article className={styles.card}>
          <h3>Artículo 2</h3>
          <p>Contenido del segundo artículo.</p>
        </article>
      </div>
    </main>
  );
}
