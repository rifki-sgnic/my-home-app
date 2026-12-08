"use server";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { getCurrentMonthKey } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath, updateTag } from "next/cache";

export async function addMonthlyBill(formData: FormData) {
  const supabase = await createClient();

  const name = (formData.get("name") as string)?.trim();
  const amount = Number(formData.get("amount")) || 0;
  const dueDay = Math.min(
    31,
    Math.max(1, Number(formData.get("due_day")) || 1),
  );

  if (!name) return { error: "Nama tagihan wajib diisi." };

  const payload = {
    name,
    amount,
    due_day: dueDay,
    category: (formData.get("category") as string) || "Utilitas",
    notes: (formData.get("notes") as string)?.trim() || null,
  };

  const { error } = await supabase.from("monthly_bills").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.bills);
  revalidatePath("/bills");
  revalidatePath("/");
  return { success: true };
}

export async function updateMonthlyBill(id: string, formData: FormData) {
  const supabase = await createClient();

  const name = (formData.get("name") as string)?.trim();
  const amount = Number(formData.get("amount")) || 0;
  const dueDay = Math.min(
    31,
    Math.max(1, Number(formData.get("due_day")) || 1),
  );

  if (!name) return { error: "Nama tagihan wajib diisi." };

  const payload = {
    name,
    amount,
    due_day: dueDay,
    category: (formData.get("category") as string) || "Utilitas",
  };

  const { error } = await supabase
    .from("monthly_bills")
    .update(payload)
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.bills);
  revalidatePath("/bills");
  revalidatePath("/");
  return { success: true };
}

export async function toggleBillPaid(id: string, isCurrentlyPaid: boolean) {
  const supabase = await createClient();

  const nextPaidMonth = isCurrentlyPaid ? null : getCurrentMonthKey();

  const { error } = await supabase
    .from("monthly_bills")
    .update({ last_paid_month: nextPaidMonth })
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.bills);
  revalidatePath("/bills");
  revalidatePath("/");
  return { success: true };
}

export async function deleteMonthlyBill(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("monthly_bills").delete().eq("id", id);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.bills);
  revalidatePath("/bills");
  revalidatePath("/");
  return { success: true };
}

export async function restoreMonthlyBill(bill: {
  name: string;
  amount: number;
  due_day: number;
  category?: string;
  last_paid_month?: string | null;
  notes?: string | null;
}) {
  const supabase = await createClient();

  const payload = {
    name: bill.name,
    amount: bill.amount,
    due_day: bill.due_day,
    category: bill.category || "Utilitas",
    last_paid_month: bill.last_paid_month || null,
    notes: bill.notes || null,
  };

  const { error } = await supabase.from("monthly_bills").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.bills);
  revalidatePath("/bills");
  revalidatePath("/");
  return { success: true };
}
