import { ExpenseFormDrawer } from "@/components/finance/ExpenseFormDrawer";
import { FinanceClient } from "@/components/finance/FinanceClient";
import { PageErrorBanner } from "@/components/shared/PageErrorBanner";
import { PageHeader } from "@/components/shared/PageHeader";
import { getFinanceHistory } from "@/lib/queries";
import { getAccessToken } from "@/lib/supabase/server";
import { Suspense } from "react";

async function FinanceData() {
  const accessToken = await getAccessToken();
  const { data: items, error } = await getFinanceHistory(accessToken);

  if (error) {
    return (
      <PageErrorBanner message={`Gagal memuat riwayat pengeluaran: ${error}`} />
    );
  }

  return <FinanceClient items={items} />;
}

function FinanceSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-44 rounded-2xl border-2 border-black bg-neutral-200 shadow-[4px_4px_0px_#000]" />
      <div className="h-10 rounded-xl border-2 border-black bg-neutral-200 shadow-[2px_2px_0px_#000]" />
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

export default function FinancePage() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Riwayat & Harga"
        subtitle="Pantau pengeluaran bulanan & bandingkan harga toko."
        backHref="/"
        action={<ExpenseFormDrawer />}
      />

      <Suspense fallback={<FinanceSkeleton />}>
        <FinanceData />
      </Suspense>
    </div>
  );
}
