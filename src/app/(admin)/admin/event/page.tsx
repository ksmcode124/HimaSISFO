'use client';

import { HeaderSection } from '@/features/admin/components/headerSection';
import { AdminTable } from '@/features/admin/components/adminTable';
import { FormModal } from '@/features/admin/components/formModal';
import { DetailModal } from '@/features/admin/components/detailModal';
import { ConfirmationModal } from '@/features/admin/components/confirmationModal';
import { useAdminModal } from '@/features/admin/hooks/useAdminModal';
import { useConfirm } from '@/features/admin/hooks/useConfirm';
import { kegiatanColumns } from '@/features/admin/components/columns/kegiatanColumns';
import { eventSchema, updateEventSchema } from '@/schemas/event.schema';
import { useAdminEntity, useAdminEntityDetail } from '@/features/admin/hooks/useAdminEntity';
import { AdminEventRow, AdminEventDetail, EventResponseAdmin } from '@/features/admin/types';
import { api } from '@/lib/services/api';
import z from 'zod';
import { eventFormFields } from '@/features/admin/components/forms/event-form-config';
import { useEffect, useMemo, useState } from 'react';
import type { FormField, SelectOption } from '@/features/admin/components/formModal';

export default function EventPage() {
  const modal = useAdminModal();
  const confirm = useConfirm();
  const [kabinetOptions, setKabinetOptions] = useState<SelectOption[]>([]);
  const [kabinetLoadError, setKabinetLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    api.get<Array<{ id_kabinet: number; nama_kabinet: string }>>('/api/admin/kabinet')
      .then(({ data: kabinet }) => {
        if (active) {
          setKabinetOptions(kabinet.map((item) => ({
            value: String(item.id_kabinet),
            label: item.nama_kabinet,
          })));
        }
      })
      .catch((error: unknown) => {
        console.error('Gagal memuat daftar kabinet untuk agenda:', error);
        if (active) setKabinetLoadError('Daftar kabinet gagal dimuat.');
      });

    return () => {
      active = false;
    };
  }, []);

  const formFields = useMemo<FormField[]>(() => [
    ...eventFormFields,
    {
      name: 'id_kabinet',
      label: 'Kabinet',
      type: 'select',
      required: true,
      side: 'left',
      options: kabinetOptions,
    },
  ], [kabinetOptions]);

  // CRUD + list
  const {
    data,
    isLoading,
    error,
    create,
    update,
    delete: remove,
  } = useAdminEntity<
    z.infer<typeof eventSchema>,
    z.infer<typeof updateEventSchema>,
    AdminEventRow,
    EventResponseAdmin
  >({
    entity: 'event',
    mapToRow: (res) =>
      res.map((e) => ({
        id: e.id_event,
        title: e.judul,
        description: e.deskripsi ?? '',
        end: e.tanggal_berakhir,
        start: e.tanggal_mulai
      })),
    createSchema: eventSchema,
    updateSchema: updateEventSchema,
  });

  // Detail
  const { data: detail } = useAdminEntityDetail<AdminEventDetail, EventResponseAdmin>(
    'event',
    modal.id,
    (res) => ({
      id: res.id_event,
      id_kabinet: res.id_kabinet,
      judul: res.judul,
      deskripsi: res.deskripsi ?? '',
      gambar_event: res.gambar_event ?? '',
      tanggal_mulai: res.tanggal_mulai,
      tanggal_berakhir: res.tanggal_berakhir,
      kategori: res.kategori,
    })
  );

  const memoInitialData = useMemo(() => {
    if (!detail) return {};

    return {
      judul: detail.judul,
      deskripsi: detail.deskripsi ?? '',
      gambar_event: detail.gambar_event ?? '',
      id_kabinet: detail.id_kabinet,
      kategori: detail.kategori,
      tanggal_mulai: detail.tanggal_mulai
        ? new Date(detail.tanggal_mulai)
        : undefined,
      tanggal_berakhir: detail.tanggal_berakhir
        ? new Date(detail.tanggal_berakhir)
        : undefined,
    };
  }, [detail]);


  // Delete
  const handleDelete = async (id: number) => {
    const ok = await confirm.confirm('delete')
    if (!ok) return
    await remove(id);
    modal.close();
  };

  return (
    <>
      <HeaderSection
        breadcrumbs={[{ label: 'Event', href: '/admin/event' }]}
        title="Event"
        handleAddRequest={() => modal.open('create')}
      />

      <AdminTable
        data={data}
        loading={isLoading}
        error={error}
        columns={kegiatanColumns({
          onView: (row) => modal.open('view', row),
          onEdit: (row) => modal.open('edit', row),
          onDelete: handleDelete,
        })}
      />
      {kabinetLoadError && (
        <p role="alert" className="mt-2 text-sm text-red-600">{kabinetLoadError}</p>
      )}

      {/* CREATE */}
      <FormModal
        open={modal.isCreate}
        onOpenChange={(v) => !v && modal.close()}
        title="Buat Event Baru"
        fields={formFields}
        schema={eventSchema}
        initialData={{}}
        submitLabel="Buat Event"
        onSubmit={async (data) => {
          await create(data);
          modal.close();
        }}
      />

      {/* EDIT */}
      <FormModal
        open={modal.isEdit}
        onOpenChange={(v) => !v && modal.close()}
        title="Edit Event"
        fields={formFields}
        schema={updateEventSchema}
        initialData={memoInitialData ?? {}}
        submitLabel="Update"
        onSubmit={async (data) => {
          if (!detail?.id) return;
          await update({ id: detail.id, data });
          modal.close();
        }}
      />

      <DetailModal
        open={modal.isView}
        onOpenChange={(v) => !v && modal.close()}
        id={modal.id ?? undefined}
        fetchDetail={async (id) => {
          const res = await api.get<EventResponseAdmin>(`/api/admin/event/${id}`);
          return res.data;
        }}
        mapDetailToUI={(d) => ({
          title: d.judul,
          subtitle: d.tanggal_mulai,
          imageUrl: d.gambar_event ?? '',
          meta: [],
          deskripsi: d.deskripsi ?? '',
        })}
        onEdit={(id) => modal.open('edit', id)}
        onDelete={handleDelete}
      />


      <ConfirmationModal
        open={confirm.open}
        variant={confirm.variant}
        handleConfirm={confirm.handleConfirm}
        handleCancel={confirm.handleCancel}
      />;
    </>
  );
}
