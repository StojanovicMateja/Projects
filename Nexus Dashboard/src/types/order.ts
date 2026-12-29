export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";

export interface Order {
  id: number;
  customer: string;
  date: string;
  total: number;
  status: OrderStatus;
  items: number;
}
