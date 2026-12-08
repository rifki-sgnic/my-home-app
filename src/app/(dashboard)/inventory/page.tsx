import { InventoryFormDrawer } from "@/components/inventory/InventoryFormDrawer";
import { InventoryListClient } from "@/components/inventory/InventoryListClient";
import { PageErrorBanner } from "@/components/shared/PageErrorBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { getInventoryItems } from "@/lib/queries";
import { getAccessToken } from "@/lib/supabase/server";
import { Suspense } from "react";

async function InventoryData() {
  const accessToken = await getAccessToken();
  const { data: items, error } = await getInventoryItems(accessToken);

  if (error) {
    return <PageErrorBanner message={`Gagal memuat data: ${error}`} />;
  }

  return <InventoryListClient items={items} />;
}

function InventorySkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-14 rounded-xl border-2 border-black bg-neutral-200 shadow-[2.5px_2.5px_0px_#000]"
          />
        ))}
      </div>
      <div className="h-10 rounded-xl border-2 border-black bg-neutral-200 shadow-[2px_2px_0px_#000]" />
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 rounded-2xl border-2 border-black bg-neutral-200 shadow-[3px_3px_0px_#000]"
          />
        ))}
      </div>
    </div>
  );
}

export default function InventoryPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Stok Barang"
        subtitle="Tap status untuk ubah & otomatis masuk daftar belanja."
        action={<InventoryFormDrawer />}
      />

      <Suspense fallback={<InventorySkeleton />}>
        <InventoryData />
      </Suspense>
    </div>
  );
}
