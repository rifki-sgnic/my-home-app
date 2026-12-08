import { BillFormDrawer } from "@/components/bills/BillFormDrawer";
import { BillsClient } from "@/components/bills/BillsClient";
import { PageErrorBanner } from "@/components/shared/PageErrorBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { getCurrentMonthKey } from "@/lib/format";
import { getMonthlyBills } from "@/lib/queries";
import { getAccessToken } from "@/lib/supabase/server";
import { connection } from "next/server";
import { Suspense } from "react";

async function BillsData() {
  await connection();
  const accessToken = await getAccessToken();
  const currentMonthKey = getCurrentMonthKey();

  const { data: bills, error } = await getMonthlyBills(accessToken);

  if (error) {
    return <PageErrorBanner message={`Gagal memuat tagihan: ${error}`} />;
  }

  return <BillsClient bills={bills} currentMonthKey={currentMonthKey} />;
}

function BillsSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-36 rounded-2xl border-2 border-black bg-neutral-200 shadow-[4px_4px_0px_#000]" />
      <div className="space-y-2.5">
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

export default function BillsPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Tagihan Rutin"
        subtitle="Pantau jatuh tempo & pembayaran tagihan bulanan."
        action={<BillFormDrawer />}
      />

      <Suspense fallback={<BillsSkeleton />}>
        <BillsData />
      </Suspense>
    </div>
  );
}
