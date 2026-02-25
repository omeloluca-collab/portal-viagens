import Link from "next/link";
import styles from "./CardDestino.module.css";
import type { Destino } from "@/data/destinos";

type CardDestinoProps = {
  destino: Destino;
};

export function CardDestino({ destino }: CardDestinoProps) {
  return (
    <Link className={styles.card} href={`/destinos/${destino.id}`}>
      <div className={styles.imageWrap}>
        <img className={styles.image} src={destino.imagem} alt={destino.nome} />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{destino.nome}</h3>
        <p className={styles.subtitle}>{destino.destaque}</p>
        <span className={styles.cta}>Ver detalhes →</span>
      </div>
    </Link>
  );
}