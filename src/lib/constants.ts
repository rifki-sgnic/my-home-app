export const STORE_OPTIONS = [
  "Supermarket",
  "Minimarket",
  "Pasar",
  "Toko",
  "Online",
] as const;

export const EXPENSE_STORE_OPTIONS = [...STORE_OPTIONS, "Lainnya"] as const;

export const SHOPPING_STORE_OPTIONS = [
  "Supermarket",
  "Minimarket",
  "Pasar",
  "Toko",
  "Online",
] as const;

export const INVENTORY_LOCATIONS = [
  "Dapur",
  "Kamar",
  "Kulkas",
  "Kamar Mandi",
  "Gudang",
] as const;

export const UNIT_OPTIONS = [
  "pcs",
  "kg",
  "gram",
  "liter",
  "ml",
  "botol",
  "pak",
  "dus",
  "ikat",
] as const;

export const BILL_CATEGORIES = [
  { value: "Utilitas", label: "Utilitas (Listrik/Air/Gas)" },
  { value: "Internet", label: "Internet & TV" },
  { value: "Iuran", label: "IPL / Kebersihan / Keamanan" },
  { value: "Langganan", label: "Langganan Digital" },
  { value: "Cicilan", label: "Cicilan / Lainnya" },
] as const;

export const MAINTENANCE_INTERVALS = [
  { value: "30", label: "Tiap 1 bulan (30 hr)" },
  { value: "60", label: "Tiap 2 bulan (60 hr)" },
  { value: "90", label: "Tiap 3 bulan (90 hr)" },
  { value: "180", label: "Tiap 6 bulan (180 hr)" },
  { value: "365", label: "Tiap 1 tahun (365 hr)" },
] as const;

export const NEOBRUTAL_LABEL =
  "text-xs font-black uppercase tracking-wider text-black";

export const NEOBRUTAL_INPUT =
  "rounded-xl border-2 border-black bg-white text-black placeholder:text-neutral-500 shadow-[2px_2px_0px_0px_#000] font-bold";

export const NEOBRUTAL_SELECT_TRIGGER =
  "w-full rounded-xl border-2 border-black bg-white text-black shadow-[2px_2px_0px_0px_#000] font-bold";

export const NEOBRUTAL_SELECT_CONTENT =
  "rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] bg-white text-black font-bold";
