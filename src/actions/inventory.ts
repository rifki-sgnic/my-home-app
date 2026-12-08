"use server";

import { CACHE_TAGS } from "@/lib/cache-tags";
import {
  computeRestockQuantity,
  computeStockStatus,
  formatQuantity,
} from "@/lib/stock";
import { createClient } from "@/lib/supabase/server";
import type { StockStatus } from "@/types/database";
import { revalidatePath, updateTag } from "next/cache";

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

async function ensureAutoRestock(
  supabase: SupabaseServerClient,
  item: {
    id: string;
    name: string;
    quantity: number;
    min_quantity: number;
    unit: string;
    default_store: string;
    last_price: number;
  },
) {
  const { data: existing } = await supabase
    .from("shopping_list")
    .select("id")
    .eq("inventory_item_id", item.id)
    .eq("is_checked", false)
    .maybeSingle();

  if (existing) return;

  const buyQty = computeRestockQuantity(item.quantity ?? 0, item.min_quantity ?? 1);
  const unit = item.unit || "pcs";
  const unitPrice = item.last_price || 0;

  await supabase.from("shopping_list").insert({
    inventory_item_id: item.id,
    name: item.name,
    store: item.default_store || "Supermarket",
    quantity: buyQty,
    unit,
    quantity_note: formatQuantity(buyQty, unit),
    estimated_price: unitPrice * buyQty,
  });
}

function revalidateInventoryRoutes(includeShopping: boolean = false) {
  updateTag(CACHE_TAGS.inventory);
  if (includeShopping) updateTag(CACHE_TAGS.shopping);
  revalidatePath("/inventory");
  if (includeShopping) revalidatePath("/shopping");
  revalidatePath("/");
}

export async function addInventoryItem(formData: FormData) {
  const supabase = await createClient();

  const name = (formData.get("name") as string)?.trim();
  if (!name) return { error: "Nama barang wajib diisi." };

  const quantity = formData.has("quantity")
    ? Math.max(0, Number(formData.get("quantity")) || 0)
    : 1;
  const minQuantity = formData.has("min_quantity")
    ? Math.max(0, Number(formData.get("min_quantity")) || 0)
    : 1;
  const unit = (formData.get("unit") as string)?.trim() || "pcs";
  const status = computeStockStatus(quantity, minQuantity);

  const payload = {
    name,
    category: (formData.get("category") as string) || "Lainnya",
    location: (formData.get("location") as string) || "Dapur Kering",
    status,
    quantity,
    unit,
    min_quantity: minQuantity,
    expiry_date: (formData.get("expiry_date") as string) || null,
    last_price: Number(formData.get("last_price")) || 0,
    default_store: (formData.get("default_store") as string) || "Supermarket",
    notes: (formData.get("notes") as string) || null,
  };

  const { data: inserted, error } = await supabase
    .from("inventory_items")
    .insert(payload)
    .select()
    .single();
  if (error || !inserted) return { error: error?.message || "Gagal menambah barang." };

  const needsRestock = status === "menipis" || status === "habis";
  if (needsRestock) {
    await ensureAutoRestock(supabase, inserted);
  }

  revalidateInventoryRoutes(needsRestock);
  return { success: true };
}

export async function updateInventoryItem(itemId: string, formData: FormData) {
  const supabase = await createClient();

  const name = (formData.get("name") as string)?.trim();
  if (!name) return { error: "Nama barang wajib diisi." };

  const quantity = formData.has("quantity")
    ? Math.max(0, Number(formData.get("quantity")) || 0)
    : 1;
  const minQuantity = formData.has("min_quantity")
    ? Math.max(0, Number(formData.get("min_quantity")) || 0)
    : 1;
  const unit = (formData.get("unit") as string)?.trim() || "pcs";
  const status = computeStockStatus(quantity, minQuantity);

  const payload = {
    name,
    location: (formData.get("location") as string) || "Dapur",
    default_store: (formData.get("default_store") as string) || "Supermarket",
    quantity,
    unit,
    min_quantity: minQuantity,
    status,
    last_price: Number(formData.get("last_price")) || 0,
    expiry_date: (formData.get("expiry_date") as string) || null,
    updated_at: new Date().toISOString(),
  };

  const { data: updated, error } = await supabase
    .from("inventory_items")
    .update(payload)
    .eq("id", itemId)
    .select()
    .single();

  if (error || !updated) return { error: error?.message || "Gagal memperbarui barang." };

  const needsRestock = status === "menipis" || status === "habis";
  if (needsRestock) {
    await ensureAutoRestock(supabase, updated);
  }

  revalidateInventoryRoutes(needsRestock);
  return { success: true };
}

export async function updateInventoryQuantity(
  itemId: string,
  nextQuantity: number,
) {
  const supabase = await createClient();
  const safeQty = Math.max(0, Math.round(nextQuantity));

  const { data: current, error: fetchError } = await supabase
    .from("inventory_items")
    .select("min_quantity")
    .eq("id", itemId)
    .single();

  if (fetchError || !current) {
    return { error: fetchError?.message || "Barang tidak ditemukan." };
  }

  const nextStatus = computeStockStatus(safeQty, current.min_quantity ?? 1);

  const { data: updated, error: updateError } = await supabase
    .from("inventory_items")
    .update({
      quantity: safeQty,
      status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("id", itemId)
    .select()
    .single();

  if (updateError || !updated) {
    return { error: updateError?.message || "Gagal memperbarui jumlah stok." };
  }

  const needsRestock = nextStatus === "menipis" || nextStatus === "habis";
  if (needsRestock) {
    await ensureAutoRestock(supabase, updated);
  }

  revalidateInventoryRoutes(needsRestock);
  return { success: true, status: nextStatus, quantity: safeQty };
}

export async function updateStockStatus(
  itemId: string,
  nextStatus: StockStatus,
) {
  const supabase = await createClient();

  const { data: item, error: updateError } = await supabase
    .from("inventory_items")
    .update({ status: nextStatus, updated_at: new Date().toISOString() })
    .eq("id", itemId)
    .select()
    .single();

  if (updateError || !item) {
    return { error: updateError?.message || "Gagal update status." };
  }

  const needsRestock = nextStatus === "menipis" || nextStatus === "habis";
  if (needsRestock) {
    await ensureAutoRestock(supabase, item);
  }

  revalidateInventoryRoutes(needsRestock);
  return { success: true };
}

export async function deleteInventoryItem(itemId: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("inventory_items")
    .delete()
    .eq("id", itemId);

  if (error) return { error: error.message };

  revalidateInventoryRoutes(false);
  return { success: true };
}

export async function restoreInventoryItem(item: {
  name: string;
  category?: string;
  location?: string;
  status?: StockStatus;
  quantity?: number;
  unit?: string;
  min_quantity?: number;
  expiry_date?: string | null;
  last_price?: number;
  default_store?: string;
  notes?: string | null;
}) {
  const supabase = await createClient();

  const payload = {
    name: item.name,
    category: item.category || "Lainnya",
    location: item.location || "Dapur Kering",
    status: item.status || "aman",
    quantity: item.quantity ?? 1,
    unit: item.unit || "pcs",
    min_quantity: item.min_quantity ?? 1,
    expiry_date: item.expiry_date || null,
    last_price: item.last_price || 0,
    default_store: item.default_store || "Supermarket",
    notes: item.notes || null,
  };

  const { error } = await supabase.from("inventory_items").insert(payload);
  if (error) return { error: error.message };

  revalidateInventoryRoutes(false);
  return { success: true };
}
