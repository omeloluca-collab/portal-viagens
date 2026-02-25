import Link from "next/link";
import styles from "./Layout.module.css";

type LayoutProps = {
  children: React.ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            ✈️ Portal de Viagens
          </Link>

          <nav className={styles.nav}>
            <Link className={styles.navLink} href="/">
              Início
            </Link>
            <Link className={styles.navLink} href="/destinos">
              Destinos
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Portal de Viagens • Next.js + CSS Modules</p>
      </footer>
    </div>
  );
}