import Image from "next/image";
import { useState } from "react";
import styles from "./UserSummary.module.css";

// composant affichant un résumé du profil utilisateur avec photo, nom et statistiques

// formate la date de création du profil utilisateur en français
export function formatMemberSince(createdAt) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(createdAt));
}

export default function UserSummary({ user, profileCard = false }) {
  const { profile, statistics } = user;
  const [imageError, setImageError] = useState(false);
  const memberSince = formatMemberSince(profile.createdAt);

  return (
    <section className={profileCard ? styles.profileCard : styles.dashboardCard}>
      {profile.profilePicture && !imageError ? (
        <Image
          src={profile.profilePicture}
          alt={`Profil de ${profile.firstName}`}
          width={96}
          height={96}
          className={styles.picture}
          loading="eager"
          unoptimized
          onError={() => setImageError(true)}
        />
      ) : (
        <div className={styles.picturePlaceholder} aria-label="Photo de profil indisponible">
          {profile.firstName?.[0]}{profile.lastName?.[0]}
        </div>
      )}
      <div>
        <h2>{profile.firstName} {profile.lastName}</h2>
        <p>Membre depuis le {memberSince}</p>
      </div>
      {!profileCard && (
        <div className={styles.distance}>
          <span>Distance totale parcourue</span>
          <strong>
            <Image src="/icons/acheivement.png" alt="" width={30} height={30} />
            {statistics.totalDistance} km
          </strong>
        </div>
      )}
    </section>
  );
}
