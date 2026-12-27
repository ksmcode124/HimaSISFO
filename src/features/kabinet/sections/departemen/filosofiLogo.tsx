import type { ElemenDepartemen } from "@/lib/types/interface";
import Image from 'next/image';

export default function DepartemenFilosofiLogo({ data }: { data: ElemenDepartemen[] }) {
  return (
    <section>
      {/* <h2>Filosofi Logo</h2>
      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.nama_elemen}</h3>
          <p>{item.deskripsi_elemen}</p>
        </div>
      ))} */}
    </section>
  );
}