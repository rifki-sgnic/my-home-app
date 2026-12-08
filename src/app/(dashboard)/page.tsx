import { DashboardBentoGrid } from "@/components/dashboard/DashboardBentoGrid";
import { DashboardSkeleton } from "@/components/dashboard/DashboardSkeleton";
import { PageHeader } from "@/components/shared/PageHeader";
import { addDaysToToday, getCurrentMonthKey } from "@/lib/format";
import { getDashboardSummary } from "@/lib/queries";
import { getAccessToken } from "@/lib/supabase/server";
import { connection } from "next/server";
import { Suspense } from "react";

async function DashboardData() {
  await connection();
  const accessToken = await getAccessToken();

  const now = new Date();
  const currentMonthKey = getCurrentMonthKey(now);
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const nextWeek = addDaysToToday(7);

  const { lowStockItems, shoppingItems, dueTasks, spendingRows, bills } =
    await getDashboardSummary(accessToken, firstDayOfMonth, nextWeek);

  const habisCount = lowStockItems.filter((i) => i.status === "habis").length;
  const menipisCount = lowStockItems.filter(
    (i) => i.status === "menipis",
  ).length;
  const topDepletedNames = lowStockItems
    .slice(0, 2)
    .map((i) => i.name)
    .join(", ");

  const shoppingEstimate = shoppingItems.reduce(
    (sum, item) => sum + (item.estimated_price || 0),
    0,
  );

  const unpaidBills = bills.filter((b) => b.last_paid_month !== currentMonthKey);
  const paidBillsCount = bills.length - unpaidBills.length;
  const unpaidBillsAmount = unpaidBills.reduce(
    (sum, b) => sum + (b.amount || 0),
    0,
  );
  const totalBillsAmount = bills.reduce(
    (sum, b) => sum + (b.amount || 0),
    0,
  );

  const monthlySpend = spendingRows.reduce(
    (sum, row) => sum + (row.price || 0),
    0,
  );

  const monthName = now.toLocaleDateString("id-ID", { month: "long" });

  return (
    <div className="space-y-4">
      <PageHeader
        title="Ringkasan Rumah"
        subtitle="Pantau kondisi stok, belanja, dan perawatan hari ini."
      />

      <DashboardBentoGrid
        monthName={monthName}
        monthlySpend={monthlySpend}
        transactionCount={spendingRows.length}
        lowStockCount={lowStockItems.length}
        habisCount={habisCount}
        menipisCount={menipisCount}
        topDepletedNames={topDepletedNames}
        shoppingCount={shoppingItems.length}
        shoppingEstimate={shoppingEstimate}
        unpaidBillsCount={unpaidBills.length}
        unpaidBillsAmount={unpaidBillsAmount}
        paidBillsCount={paidBillsCount}
        totalBillsCount={bills.length}
        totalBillsAmount={totalBillsAmount}
        dueTasksCount={dueTasks.length}
        nearestTask={dueTasks[0] || null}
      />
    </div>
  );
}

export default function DashboardHomePage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardData />
    </Suspense>
  );
}
