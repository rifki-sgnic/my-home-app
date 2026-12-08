import { CACHE_TAGS } from "@/lib/cache-tags";
import type {
  InventoryItem,
  MaintenanceTask,
  MonthlyBill,
  PriceHistoryItem,
  ShoppingItem,
} from "@/types/database";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";

const STRICT_CACHE_LIFE = { stale: 0, revalidate: 60, expire: 300 } as const;

function createTokenClient(accessToken: string) {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      global: accessToken
        ? { headers: { Authorization: `Bearer ${accessToken}` } }
        : undefined,
    },
  );
}

export async function getInventoryItems(accessToken: string) {
  "use cache";
  cacheLife(STRICT_CACHE_LIFE);
  cacheTag(CACHE_TAGS.inventory);

  const supabase = createTokenClient(accessToken);
  const { data, error } = await supabase
    .from("inventory_items")
    .select("*")
    .order("updated_at", { ascending: false });

  return {
    data: (data as InventoryItem[]) || [],
    error: error?.message ?? null,
  };
}

export async function getShoppingItems(accessToken: string) {
  "use cache";
  cacheLife(STRICT_CACHE_LIFE);
  cacheTag(CACHE_TAGS.shopping);

  const supabase = createTokenClient(accessToken);
  const { data, error } = await supabase
    .from("shopping_list")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    data: (data as ShoppingItem[]) || [],
    error: error?.message ?? null,
  };
}

export async function getMonthlyBills(accessToken: string) {
  "use cache";
  cacheLife(STRICT_CACHE_LIFE);
  cacheTag(CACHE_TAGS.bills);

  const supabase = createTokenClient(accessToken);
  const { data, error } = await supabase
    .from("monthly_bills")
    .select("*")
    .order("due_day", { ascending: true });

  return {
    data: (data as MonthlyBill[]) || [],
    error: error?.message ?? null,
  };
}

export async function getFinanceHistory(accessToken: string) {
  "use cache";
  cacheLife(STRICT_CACHE_LIFE);
  cacheTag(CACHE_TAGS.finance);

  const supabase = createTokenClient(accessToken);
  const { data, error } = await supabase
    .from("price_history")
    .select("*")
    .order("purchased_at", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(100);

  return {
    data: (data as PriceHistoryItem[]) || [],
    error: error?.message ?? null,
  };
}

export async function getMaintenanceTasks(accessToken: string) {
  "use cache";
  cacheLife(STRICT_CACHE_LIFE);
  cacheTag(CACHE_TAGS.maintenance);

  const supabase = createTokenClient(accessToken);
  const { data, error } = await supabase
    .from("maintenance_tasks")
    .select("*")
    .order("next_due_at", { ascending: true });

  return {
    data: (data as MaintenanceTask[]) || [],
    error: error?.message ?? null,
  };
}

export async function getDashboardSummary(
  accessToken: string,
  firstDayOfMonth: string,
  nextWeek: string,
) {
  "use cache";
  cacheLife(STRICT_CACHE_LIFE);
  cacheTag(
    CACHE_TAGS.inventory,
    CACHE_TAGS.shopping,
    CACHE_TAGS.bills,
    CACHE_TAGS.finance,
    CACHE_TAGS.maintenance,
  );

  const supabase = createTokenClient(accessToken);

  const [inventoryRes, shoppingRes, maintenanceRes, spendingRes, billsRes] =
    await Promise.all([
      supabase
        .from("inventory_items")
        .select("id, name, status")
        .in("status", ["habis", "menipis"]),
      supabase
        .from("shopping_list")
        .select("id, estimated_price")
        .eq("is_checked", false),
      supabase
        .from("maintenance_tasks")
        .select("id, title, next_due_at")
        .lte("next_due_at", nextWeek)
        .order("next_due_at", { ascending: true }),
      supabase
        .from("price_history")
        .select("price")
        .gte("purchased_at", firstDayOfMonth),
      supabase
        .from("monthly_bills")
        .select("id, name, amount, due_day, last_paid_month")
        .order("due_day", { ascending: true }),
    ]);

  return {
    lowStockItems: inventoryRes.data || [],
    shoppingItems: shoppingRes.data || [],
    dueTasks: maintenanceRes.data || [],
    spendingRows: spendingRes.data || [],
    bills: billsRes.data || [],
  };
}
