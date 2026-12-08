"use server";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath, updateTag } from "next/cache";

export async function addManualExpense(formData: FormData) {
  const supabase = await createClient();

  const itemName = (formData.get("item_name") as string)?.trim();
  const price = Number(formData.get("price"));

  if (!itemName) return { error: "Nama item wajib diisi." };
  if (!price || price <= 0) return { error: "Harga harus lebih dari 0." };

  const today = new Date().toISOString().split("T")[0];

  const payload = {
    item_name: itemName,
    price,
    store: (formData.get("store") as string) || "Lainnya",
    purchased_at: (formData.get("purchased_at") as string) || today,
  };

  const { error } = await supabase.from("price_history").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.finance);
  revalidatePath("/finance");
  revalidatePath("/");
  return { success: true };
}

export async function updatePriceHistory(id: string, formData: FormData) {
  const supabase = await createClient();

  const itemName = (formData.get("item_name") as string)?.trim();
  const price = Number(formData.get("price"));

  if (!itemName) return { error: "Nama item wajib diisi." };
  if (!price || price <= 0) return { error: "Harga harus lebih dari 0." };

  const payload = {
    item_name: itemName,
    price,
    store: (formData.get("store") as string) || "Lainnya",
    purchased_at:
      (formData.get("purchased_at") as string) ||
      new Date().toISOString().split("T")[0],
  };

  const { error } = await supabase
    .from("price_history")
    .update(payload)
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.finance);
  revalidatePath("/finance");
  revalidatePath("/");
  return { success: true };
}

export async function deletePriceHistory(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("price_history").delete().eq("id", id);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.finance);
  revalidatePath("/finance");
  revalidatePath("/");
  return { success: true };
}

export async function restorePriceHistory(item: {
  item_name: string;
  price: number;
  store: string | null;
  purchased_at: string;
  inventory_item_id?: string | null;
}) {
  const supabase = await createClient();

  const payload = {
    item_name: item.item_name,
    price: item.price,
    store: item.store || "Lainnya",
    purchased_at: item.purchased_at,
    inventory_item_id: item.inventory_item_id || null,
  };

  const { error } = await supabase.from("price_history").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.finance);
  revalidatePath("/finance");
  revalidatePath("/");
  return { success: true };
}
