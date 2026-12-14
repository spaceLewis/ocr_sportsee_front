import Link from "next/link";
import { routes } from "@/lib/routes";
import styles from "./page.module.css";

export default function NotFound() {
  return (
    <main className={styles.main} lang="fr">
      <h1>Page introuvable</h1>
      <p>Erreur 404</p>
      <Link href={routes.home} className={styles.homeLink}>
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
