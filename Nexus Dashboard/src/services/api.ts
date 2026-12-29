import axios from "axios";

// Javni demo API. Nije produkciona baza; sluzi za vezbu API integracije.
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

export interface ApiProduct {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
}
export interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: { name?: string };
}
export interface ApiCart {
  id: number;
  total: number;
  totalProducts: number;
  userId: number;
  products: Array<{ quantity: number }>;
}
export interface ApiList<T> { products?: T[]; users?: T[]; carts?: T[] }

export async function fetchApiProducts() {
  const response = await api.get<ApiList<ApiProduct>>("/products?limit=20");
  return response.data.products ?? [];
}
export async function fetchApiCustomers() {
  const response = await api.get<ApiList<ApiUser>>("/users?limit=20");
  return response.data.users ?? [];
}
export async function fetchApiOrders() {
  const response = await api.get<ApiList<ApiCart>>("/carts?limit=20");
  return response.data.carts ?? [];
}
