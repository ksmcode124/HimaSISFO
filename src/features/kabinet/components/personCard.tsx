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
  if (
    normalized === "kepala departemen" ||
    normalized === "kadep" ||
    (normalized.includes("kepala") && !normalized.includes("wakil"))
  ) {
    return "KADEP";
  }
  if (
    normalized === "wakil kepala departemen" ||
    normalized === "wakadep" ||
    (normalized.includes("wakil") && normalized.includes("kepala"))
  ) {
    return "WAKADEP";
  }
  if (
    normalized.includes("sekretaris bendahara") ||
    normalized.includes("sekretaris & bendahara") ||
    normalized === "sekbend" ||
    normalized === "sekben"
  ) {
    return "SEKBEND";
  }
  if (normalized.startsWith("sekretaris")) return "SEKRETARIS";
  if (normalized.startsWith("bendahara")) return "BENDAHARA";
  if (normalized.includes("staff") || normalized.includes("staf")) return "STAFF";
  return jabatan.trim().toUpperCase();
}

function getNameFontSize(name: string): string | undefined {
  const len = name.trim().length;
  if (len >= 22) return "3.3cqw";
  if (len >= 19) return "3.7cqw";
  if (len >= 16) return "4.2cqw";
  return undefined;
}

export default function PersonCard({ member }: Props) {
  const verticalLabel = getVerticalLabel(member.jabatan);
  const isLong = verticalLabel.length > 7;
  const nameFontSize = getNameFontSize(member.nama_anggota);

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
          <h2 style={nameFontSize ? { fontSize: nameFontSize } : undefined}>
            {member.nama_anggota}
          </h2>
          <p>{member.jabatan}</p>
        </div>
      </div>
    </article>
  );
}
