import type { Order } from "../types/order";

export const initialOrders: Order[] = [
  { id: 1001, customer: "Olivia Rhye", date: "2026-12-18", total: 1299, status: "Delivered", items: 2 },
  { id: 1002, customer: "Phoenix Baker", date: "2026-12-19", total: 349, status: "Processing", items: 1 },
  { id: 1003, customer: "Lana Steiner", date: "2026-12-20", total: 2548, status: "Pending", items: 3 },
  { id: 1004, customer: "Demi Wilkinson", date: "2026-12-21", total: 99, status: "Shipped", items: 1 },
  { id: 1005, customer: "Candice Wu", date: "2026-12-22", total: 549, status: "Cancelled", items: 1 },
];
