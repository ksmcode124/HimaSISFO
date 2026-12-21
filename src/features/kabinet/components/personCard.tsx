import styles from "./personCard.module.css";

export type IntiMember = {
  id: number;
  nama_anggota: string;
  jabatan: string;
  foto_anggota: string | null;
};

type Props = {
  member: IntiMember;
};

function getVerticalLabel(jabatan: string): string {
  const normalized = jabatan.trim().toLowerCase();
  if (normalized === "ketua" || normalized === "ketua himpunan") return "KAHIM";
  if (normalized === "wakil ketua" || normalized === "wakil ketua himpunan") return "WAKAHIM";
  if (normalized.startsWith("sekretaris")) return "SEKRETARIS";
  if (normalized.startsWith("bendahara")) return "BENDAHARA";
  return jabatan.trim().toUpperCase();
}

export default function PersonCard({ member }: Props) {
  const verticalLabel = getVerticalLabel(member.jabatan);
  const isLong = verticalLabel.length > 7;

  return (
    <article className={`${styles.outerBox} pointer-events-none select-none`}>
      {/* orange accent strip */}
      <div className={styles.smallBox} aria-hidden>
        <span className={styles.sbFill} />
      </div>

      {/* drop shadow layer */}
      <div className={`${styles.smallBox} ${styles.shadeBox}`} aria-hidden>
        <span className={styles.sbFill} />
      </div>

      {/* main skewed card */}
      <div className={`${styles.cardLayer} ${styles.largeBox}`} aria-hidden />

      {/* photo clipped at bottom/sides, overflowing top */}
      <div className={`${styles.cardLayer} ${styles.photoContainer}`}>
        {member.foto_anggota && (
          <img
            src={member.foto_anggota}
            alt={member.nama_anggota}
            draggable={false}
            className={styles.memberImage}
          />
        )}
      </div>

      {/* vertical position label & nametag */}
      <div className={`${styles.cardLayer} ${styles.cardContent}`}>
        <span
          className={`${styles.structuralPosition} ${isLong ? styles.structuralPositionLong : ""}`}
        >
          {verticalLabel}
        </span>

        <div className={styles.nametag}>
          <h2>{member.nama_anggota}</h2>
          <p>{member.jabatan}</p>
        </div>
      </div>
    </article>
  );
}
