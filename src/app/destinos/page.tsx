import { destinos } from "@/data/destinos";
import { CardDestino } from "@/components/CardDestino/CardDestino";
import styles from "@/styles/Destinos.module.css";

export default function DestinosPage() {
  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <h1 className={styles.title}>Destinos</h1>
        <p className={styles.subtitle}>
          Escolha um destino para ver detalhes.
        </p>
      </header>

      <div className={styles.grid}>
        {destinos.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </section>
  );
}