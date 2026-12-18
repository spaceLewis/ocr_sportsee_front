"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/routes";
import styles from "./Footer.module.css";

// footer basique
export default function Footer() {
  const pathname = usePathname();

  if (pathname === routes.home) return null;

  return (
    <footer className={styles.footer}>
      <p>©Sportsee&nbsp; Tous droits réservés</p>
      <div className={styles.items}>
        <span>Conditions générales</span>
        <span>Contact</span>
        <Image src="/icons/icon_logo.png" alt="" width={14} height={16} />
      </div>
    </footer>
  );
}
