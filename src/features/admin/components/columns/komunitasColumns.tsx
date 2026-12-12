import { ColumnDef } from '@tanstack/react-table';
import { TableActionButtons } from '../tableActionButtons';
import { AdminKomunitasRow } from '../../types';

interface ColumnActions {
  onView?: (id: number) => void
  onEdit?: (id: number) => void
  onDelete?: (id: number) => void
}

export function komunitasColumns({
  onView,
  onEdit,
  onDelete,
}: ColumnActions): ColumnDef<AdminKomunitasRow>[] {
  return [
    { accessorKey: 'id_komunitas', header: 'ID' },
    { accessorKey: 'nama_komunitas', header: 'Nama Anggota' },
    { accessorKey: 'foto_komunitas', header: 'Foto' },
    { accessorKey: 'deskripsi', header: 'Deskripsi' },
    { accessorKey: 'link_gabung', header: 'Link Gabung' },
    // { accessorKey: 'pencapaian', header: 'Pencapaian' },
    // { accessorKey: 'foto_pencapaian', header: 'Foto Pencapaian' },
    {
      id: 'actions',
      header: 'Aksi',
      enableSorting: false,
      cell: ({ row }) => {
        const data = row.original;

        return (
          <TableActionButtons
            onView={onView ? () => onView(data.id_komunitas) : undefined}
            onEdit={onEdit ? () => onEdit(data.id_komunitas) : undefined}
            onDelete={onDelete ? () => onDelete(data.id_komunitas) : undefined}
          />
        );
      },
    },
  ];
}
