"use server";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { addDaysToToday } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath, updateTag } from "next/cache";

export async function addMaintenanceTask(formData: FormData) {
  const supabase = await createClient();

  const title = (formData.get("title") as string)?.trim();
  if (!title) return { error: "Nama perawatan wajib diisi." };

  const intervalDays = Number(formData.get("interval_days")) || 90;
  const customNextDue = (formData.get("next_due_at") as string) || null;
  const nextDueAt = customNextDue || addDaysToToday(intervalDays);

  const payload = {
    title,
    interval_days: intervalDays,
    next_due_at: nextDueAt,
    notes: (formData.get("notes") as string)?.trim() || null,
  };

  const { error } = await supabase.from("maintenance_tasks").insert(payload);
  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.maintenance);
  revalidatePath("/maintenance");
  revalidatePath("/");
  return { success: true };
}

export async function updateMaintenanceTask(id: string, formData: FormData) {
  const supabase = await createClient();

  const title = (formData.get("title") as string)?.trim();
  if (!title) return { error: "Nama perawatan wajib diisi." };

  const intervalDays = Number(formData.get("interval_days")) || 90;
  const customNextDue = (formData.get("next_due_at") as string) || null;

  const payload = {
    title,
    interval_days: intervalDays,
    ...(customNextDue ? { next_due_at: customNextDue } : {}),
    notes: (formData.get("notes") as string)?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("maintenance_tasks")
    .update(payload)
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.maintenance);
  revalidatePath("/maintenance");
  revalidatePath("/");
  return { success: true };
}

export async function markMaintenanceDone(id: string, intervalDays: number) {
  const supabase = await createClient();

  const today = new Date().toISOString().split("T")[0];
  const nextDue = addDaysToToday(intervalDays);

  const { error } = await supabase
    .from("maintenance_tasks")
    .update({
      last_done_at: today,
      next_due_at: nextDue,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.maintenance);
  revalidatePath("/maintenance");
  revalidatePath("/");
  return { success: true };
}

export async function deleteMaintenanceTask(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("maintenance_tasks")
    .delete()
    .eq("id", id);

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.maintenance);
  revalidatePath("/maintenance");
  revalidatePath("/");
  return { success: true };
}

export async function restoreMaintenanceTask(task: {
  title: string;
  interval_days: number;
  next_due_at: string;
  last_done_at?: string | null;
  notes?: string | null;
}) {
  const supabase = await createClient();

  const { error } = await supabase.from("maintenance_tasks").insert({
    title: task.title,
    interval_days: task.interval_days || 90,
    next_due_at: task.next_due_at,
    last_done_at: task.last_done_at || null,
    notes: task.notes || null,
  });

  if (error) return { error: error.message };

  updateTag(CACHE_TAGS.maintenance);
  revalidatePath("/maintenance");
  revalidatePath("/");
  return { success: true };
}
