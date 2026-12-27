import type { Departemen, Proker } from "@/lib/types/interface";

type Props = { data: Departemen; proker: Proker[] };

export default function TentangDepartemen({ data, proker }: Props) {
  return (
    <section>
      <h2>Tentang Departemen</h2>
      <p>{data.deskripsi_departemen}</p>

      {proker.map((item) => (
        <div key={item.id}>
          <h3>{item.nama_proker}</h3>
          <p>{item.deskripsi_proker}</p>
        </div>
      ))}
    </section>
  );
}