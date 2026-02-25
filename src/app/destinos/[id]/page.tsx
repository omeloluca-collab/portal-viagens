import Link from "next/link";
import { notFound } from "next/navigation";
import { destinos } from "@/data/destinos";
import styles from "@/styles/DetalheDestino.module.css";

type PageProps = {
  params: { id: string };
};

export default function DestinoDetalhePage({ params }: PageProps) {
  const destino = destinos.find((d) => d.id === params.id);

  if (!destino) return notFound();

  return (
    <article className={styles.article}>
      <Link className={styles.back} href="/destinos">
        ← Voltar para destinos
      </Link>

      <div className={styles.banner}>
        <img className={styles.image} src={destino.imagem} alt={destino.nome} />
      </div>

      <h1 className={styles.title}>{destino.nome}</h1>
      <p className={styles.highlight}>{destino.destaque}</p>
      <p className={styles.text}>{destino.descricao}</p>
    </article>
  );
}