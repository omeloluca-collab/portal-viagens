import Link from "next/link";
import styles from "@/styles/Home.module.css";

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <div className={styles.card}>
        <h1 className={styles.title}>Descubra seu próximo destino</h1>
        <p className={styles.text}>
          Um portal simples de viagens em Next.js com rotas baseadas em arquivos,
          rotas dinâmicas, componentes e CSS Modules.
        </p>

        <Link className={styles.button} href="/destinos">
          Ver destinos
        </Link>
      </div>
    </section>
  );
}