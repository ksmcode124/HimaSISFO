import { ColumnDef } from '@tanstack/react-table';
import { TableActionButtons } from '../tableActionButtons';
import { AdminPencapaianRow } from '../../types';

interface ColumnActions {
  onView?: (id: number) => void;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}

export function pencapaianColumns({
  onView,
  onEdit,
  onDelete,
}: ColumnActions): ColumnDef<AdminPencapaianRow>[] {
  return [
    { accessorKey: 'id_pencapaian', header: 'ID' },
    { accessorKey: 'judul', header: 'Judul Pencapaian' },
    { accessorKey: 'tanggal_pencapaian', header: 'Tanggal Pencapaian' },
    { accessorKey: 'foto_pencapaian', header: 'Foto' },
    {
      accessorKey: 'komunitas.nama_komunitas',
      header: 'Komunitas',
      cell: ({ row }) => row.original.komunitas?.nama_komunitas ?? '-',
    },
    {
      id: 'actions',
      header: 'Aksi',
      enableSorting: false,
      cell: ({ row }) => {
        const data = row.original;

        return (
          <TableActionButtons
            onView={onView ? () => onView(data.id_pencapaian) : undefined}
            onEdit={onEdit ? () => onEdit(data.id_pencapaian) : undefined}
            onDelete={onDelete ? () => onDelete(data.id_pencapaian) : undefined}
          />
        );
      },
    },
  ];
}
