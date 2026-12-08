export type StockStatus = "aman" | "menipis" | "habis";

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  location: string;
  status: StockStatus;
  quantity: number;
  unit: string;
  min_quantity: number;
  expiry_date: string | null;
  last_price: number;
  default_store: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ShoppingItem {
  id: string;
  inventory_item_id: string | null;
  name: string;
  store: string;
  quantity: number;
  unit: string;
  quantity_note: string;
  estimated_price: number;
  is_checked: boolean;
  created_at: string;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  interval_days: number;
  last_done_at: string | null;
  next_due_at: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PriceHistoryItem {
  id: string;
  inventory_item_id: string | null;
  item_name: string;
  price: number;
  store: string | null;
  purchased_at: string;
  created_at: string;
}

export interface MonthlyBill {
  id: string;
  name: string;
  amount: number;
  due_day: number;
  category: string;
  last_paid_month: string | null;
  notes: string | null;
  created_at: string;
}
