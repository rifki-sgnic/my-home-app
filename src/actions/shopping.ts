"use server";

import { CACHE_TAGS } from "@/lib/cache-tags";
import {
  computeStockStatus,
  formatQuantity,
  parseQuantityNote,
} from "@/lib/stock";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath, updateTag } from "next/cache";

export async function addShoppingItem(formData: FormData) {
  const supabase = await createClient();

  const name = (formData.get("name") as string)?.trim();
  if (!name) return { error: "Nama barang wajib diisi." };

  const quantity = Math.max(
    1,
    Math.round(Number(formData.get("quantity")) || 1),
  );
  const unit = (formData.get("unit") as string)?.trim() || "pcs";

  const payload = {
    name,
    store: (formData.get("store") as string) || "Supermarket",
    quantity,
    unit,
    quantity_note: formatQuantity(quantity, unit),
    estimated_price: Number(formData.get("estimated_price")) || 0,
  };

  const { error } = await supabase.from("shopping_list").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.shopping);
  revalidatePath("/shopping");
  revalidatePath("/");
  return { success: true };
}

export async function updateShoppingItem(id: string, formData: FormData) {
  const supabase = await createClient();

  const name = (formData.get("name") as string)?.trim();
  if (!name) return { error: "Nama barang wajib diisi." };

  const quantity = Math.max(
    1,
    Math.round(Number(formData.get("quantity")) || 1),
  );
  const unit = (formData.get("unit") as string)?.trim() || "pcs";

  const payload = {
    name,
    store: (formData.get("store") as string) || "Supermarket",
    quantity,
    unit,
    quantity_note: formatQuantity(quantity, unit),
    estimated_price: Number(formData.get("estimated_price")) || 0,
  };

  const { error } = await supabase
    .from("shopping_list")
    .update(payload)
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.shopping);
  revalidatePath("/shopping");
  revalidatePath("/");
  return { success: true };
}

export async function updateShoppingQuantity(id: string, nextQuantity: number) {
  const supabase = await createClient();
  const safeQty = Math.max(1, Math.round(nextQuantity));

  const { data: current, error: fetchError } = await supabase
    .from("shopping_list")
    .select("quantity, unit, quantity_note, estimated_price")
    .eq("id", id)
    .single();

  if (fetchError || !current) {
    return { error: fetchError?.message || "Item belanja tidak ditemukan." };
  }

  const prevQty = Math.max(
    1,
    current.quantity || parseQuantityNote(current.quantity_note).quantity,
  );
  const unit = current.unit || parseQuantityNote(current.quantity_note).unit;
  const nextEstimatedPrice =
    current.estimated_price > 0
      ? Math.round((current.estimated_price / prevQty) * safeQty)
      : 0;

  const { error } = await supabase
    .from("shopping_list")
    .update({
      quantity: safeQty,
      unit,
      quantity_note: formatQuantity(safeQty, unit),
      estimated_price: nextEstimatedPrice,
    })
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.shopping);
  revalidatePath("/shopping");
  revalidatePath("/");
  return {
    success: true,
    quantity: safeQty,
    estimated_price: nextEstimatedPrice,
  };
}

export async function toggleShoppingItem(id: string, isChecked: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("shopping_list")
    .update({ is_checked: isChecked })
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.shopping);
  revalidatePath("/shopping");
  revalidatePath("/");
  return { success: true };
}

export async function deleteShoppingItem(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("shopping_list").delete().eq("id", id);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.shopping);
  revalidatePath("/shopping");
  revalidatePath("/");
  return { success: true };
}

export async function restoreShoppingItem(item: {
  name: string;
  store?: string;
  quantity?: number;
  unit?: string;
  quantity_note?: string;
  estimated_price?: number;
  is_checked?: boolean;
  inventory_item_id?: string | null;
}) {
  const supabase = await createClient();

  const fallback = parseQuantityNote(item.quantity_note);
  const quantity = Math.max(1, item.quantity || fallback.quantity);
  const unit = item.unit || fallback.unit;

  const payload = {
    name: item.name,
    store: item.store || "Supermarket",
    quantity,
    unit,
    quantity_note: item.quantity_note || formatQuantity(quantity, unit),
    estimated_price: item.estimated_price || 0,
    is_checked: Boolean(item.is_checked),
    inventory_item_id: item.inventory_item_id || null,
  };

  const { error } = await supabase.from("shopping_list").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.shopping);
  revalidatePath("/shopping");
  revalidatePath("/");
  return { success: true };
}

export async function checkoutCheckedItems() {
  const supabase = await createClient();

  // 1. Ambil semua item yang sudah dicentang
  const { data: checkedItems, error: fetchError } = await supabase
    .from("shopping_list")
    .select("*")
    .eq("is_checked", true);

  if (fetchError || !checkedItems || checkedItems.length === 0) {
    return { error: "Tidak ada item yang dicentang." };
  }

  // 2. Catat ke price_history (untuk item yang ada estimasi harganya > 0)
  const historyPayloads = checkedItems
    .filter((item) => item.estimated_price > 0)
    .map((item) => ({
      inventory_item_id: item.inventory_item_id,
      item_name: item.name,
      price: item.estimated_price,
      store: item.store,
    }));

  if (historyPayloads.length > 0) {
    await supabase.from("price_history").insert(historyPayloads);
  }

  // 3. Sinkronkan SEMUA item yang dibeli ke inventory_items
  const { data: existingInventory } = await supabase
    .from("inventory_items")
    .select(
      "id, name, quantity, min_quantity, unit, last_price, default_store",
    );

  const inventoryRows = existingInventory || [];
  const inventoryById = new Map(inventoryRows.map((row) => [row.id, row]));
  const inventoryByLowerName = new Map(
    inventoryRows.map((row) => [row.name.trim().toLowerCase(), row]),
  );

  const nowIso = new Date().toISOString();

  for (const item of checkedItems) {
    const parsed = parseQuantityNote(item.quantity_note);
    const boughtQty = Math.max(
      1,
      Number(item.quantity) || parsed.quantity || 1,
    );
    const boughtUnit = item.unit || parsed.unit || "pcs";
    const unitPrice =
      item.estimated_price > 0
        ? Math.round(item.estimated_price / boughtQty)
        : 0;

    const matched =
      (item.inventory_item_id
        ? inventoryById.get(item.inventory_item_id)
        : undefined) ||
      inventoryByLowerName.get(item.name.trim().toLowerCase());

    if (matched) {
      const nextQty = (matched.quantity ?? 0) + boughtQty;
      const nextStatus = computeStockStatus(nextQty, matched.min_quantity ?? 1);

      await supabase
        .from("inventory_items")
        .update({
          quantity: nextQty,
          status: nextStatus,
          last_price: unitPrice > 0 ? unitPrice : matched.last_price,
          default_store: item.store || matched.default_store,
          updated_at: nowIso,
        })
        .eq("id", matched.id);

      // Update cache lokal agar item duplikat di checkout yang sama terakumulasi
      matched.quantity = nextQty;
      if (unitPrice > 0) matched.last_price = unitPrice;
    } else {
      const nextStatus = computeStockStatus(boughtQty, 1);
      const { data: inserted } = await supabase
        .from("inventory_items")
        .insert({
          name: item.name.trim(),
          category: "Lainnya",
          location: "Dapur",
          quantity: boughtQty,
          unit: boughtUnit,
          min_quantity: 1,
          status: nextStatus,
          last_price: unitPrice,
          default_store: item.store || "Supermarket",
        })
        .select(
          "id, name, quantity, min_quantity, unit, last_price, default_store",
        )
        .single();

      if (inserted) {
        inventoryById.set(inserted.id, inserted);
        inventoryByLowerName.set(inserted.name.trim().toLowerCase(), inserted);
      }
    }
  }

  // 4. Hapus item yang sudah dibeli dari shopping_list
  const checkedIds = checkedItems.map((item) => item.id);
  await supabase.from("shopping_list").delete().in("id", checkedIds);

  updateTag(CACHE_TAGS.shopping);
  updateTag(CACHE_TAGS.inventory);
  updateTag(CACHE_TAGS.finance);
  revalidatePath("/shopping");
  revalidatePath("/inventory");
  revalidatePath("/finance");
  revalidatePath("/");
  return { success: true, count: checkedItems.length };
}
