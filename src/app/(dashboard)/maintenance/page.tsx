import { MaintenanceCard } from "@/components/maintenance/MaintenanceCard";
import { MaintenanceFormDrawer } from "@/components/maintenance/MaintenanceFormDrawer";
import { EmptyStateCard } from "@/components/shared/EmptyStateCard";
import { PageErrorBanner } from "@/components/shared/PageErrorBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { getMaintenanceTasks } from "@/lib/queries";
import { getAccessToken } from "@/lib/supabase/server";
import { Wrench } from "lucide-react";
import { Suspense } from "react";

async function MaintenanceData() {
  const accessToken = await getAccessToken();
  const { data: list, error } = await getMaintenanceTasks(accessToken);

  return (
    <>
      {error && <PageErrorBanner message={`Gagal memuat jadwal: ${error}`} />}

      {list.length === 0 ? (
        <EmptyStateCard
          icon={Wrench}
          iconBgClassName="bg-amber-300"
          title="Belum ada jadwal perawatan."
          description='Klik tombol "Tambah" buat mulai nyatet jadwal servis AC, toren, dll.'
        />
      ) : (
        <div className="space-y-3">
          {list.map((task) => (
            <MaintenanceCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </>
  );
}

function MaintenanceSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-20 rounded-2xl border-2 border-black bg-neutral-200 shadow-[3px_3px_0px_#000]"
        />
      ))}
    </div>
  );
}

export default function MaintenancePage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Perawatan Rumah"
        subtitle="Jadwal servis rutin dan pemeliharaan peralatan rumah."
        action={<MaintenanceFormDrawer />}
      />

      <Suspense fallback={<MaintenanceSkeleton />}>
        <MaintenanceData />
      </Suspense>
    </div>
  );
}
