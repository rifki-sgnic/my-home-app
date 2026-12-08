import { PageErrorBanner } from "@/components/shared/PageErrorBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { ShoppingFormDrawer } from "@/components/shopping/ShoppingFormDrawer";
import { ShoppingListClient } from "@/components/shopping/ShoppingListClient";
import { getShoppingItems } from "@/lib/queries";
import { getAccessToken } from "@/lib/supabase/server";
import { Suspense } from "react";

async function ShoppingData() {
  const accessToken = await getAccessToken();
  const { data: items, error } = await getShoppingItems(accessToken);

  if (error) {
    return (
      <PageErrorBanner message={`Gagal memuat daftar belanja: ${error}`} />
    );
  }

  return <ShoppingListClient items={items} />;
}

function ShoppingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-28 rounded-2xl border-2 border-black bg-neutral-200 shadow-[4px_4px_0px_#000]" />
      <div className="h-10 rounded-xl border-2 border-black bg-neutral-200 shadow-[2px_2px_0px_#000] w-3/4" />
      <div className="space-y-2.5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-18 rounded-2xl border-2 border-black bg-neutral-200 shadow-[3px_3px_0px_#000]"
          />
        ))}
      </div>
    </div>
  );
}

export default function ShoppingPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Daftar Belanja"
        subtitle="Otomatis terisi dari stok menipis atau tambah belanjaan baru."
        action={<ShoppingFormDrawer />}
      />

      <Suspense fallback={<ShoppingSkeleton />}>
        <ShoppingData />
      </Suspense>
    </div>
  );
}
