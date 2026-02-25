import "./globals.css";
import { Layout } from "@/components/Layout/Layout";

export const metadata = {
  title: "Portal de Viagens",
  description: "Um portal simples de viagens feito com Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}