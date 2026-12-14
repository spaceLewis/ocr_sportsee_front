import Image from "next/image";

// composant affichant un résumé du profil utilisateur avec photo, nom et statistiques
export default function UserSummary({ user }) {
  const { profile, statistics } = user;
  const memberSince = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(profile.createdAt));

  return (
    <section>
      {profile.profilePicture && (
        <Image
          src={profile.profilePicture}
          alt={`Profil de ${profile.firstName}`}
          width={96}
          height={96}
          style={{ height: "auto" }}
          loading="eager"
          unoptimized
        />
      )}
      <h2>{profile.firstName} {profile.lastName}</h2>
      <p>Membre depuis le {memberSince}</p>
      <p>Distance totale parcourue : {statistics.totalDistance} km</p>
    </section>
  );
}
