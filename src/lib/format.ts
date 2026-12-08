/**
 * Format angka menjadi mata uang Rupiah (IDR).
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Mengembalikan key bulan berjalan dalam format YYYY-MM.
 */
export function getCurrentMonthKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

/**
 * Mengembalikan tanggal ISO (YYYY-MM-DD) setelah ditambah sejumlah hari dari hari ini.
 */
export function addDaysToToday(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

/**
 * Mengurai string tanggal YYYY-MM-DD sebagai tanggal lokal (midnight local time)
 * agar tidak terjadi pergeseran hari akibat timezone UTC.
 */
export function parseLocalDate(dateStr: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr);
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  return new Date(dateStr);
}

/**
 * Memformat string tanggal menjadi format singkat Indonesia (misal: "25 Nov").
 */
export function formatShortDateID(dateStr: string): string {
  return parseLocalDate(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });
}
