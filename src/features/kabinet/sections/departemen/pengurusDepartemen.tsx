import type { Anggota } from "@/lib/types/interface";

export default function PengurusDepartemen({ data }: { data: Anggota[] }) {
  return (
    <section>
      {/* <h2>Pengurus</h2>
      {data.map((item) => (
        <p key={item.id}>
          {item.nama_anggota} - {item.jabatan}
        </p>
      ))} */}
    </section>
  );
}