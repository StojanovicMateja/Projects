import type { Product } from "../types/product";

// Pocetni demo proizvodi koji se koriste pri prvom pokretanju aplikacije.
export const products: Product[] = [
  { id: 1, name: "MacBook Pro 14", category: "Electronics", price: 1999, stock: 12 },
  { id: 2, name: "iPhone 16 Pro", category: "Electronics", price: 1199, stock: 25 },
  { id: 3, name: "Sony WH-1000XM5", category: "Audio", price: 349, stock: 18 },
  { id: 4, name: "Logitech MX Master 3S", category: "Accessories", price: 99, stock: 40 },
  { id: 5, name: "Dell UltraSharp 27", category: "Monitors", price: 549, stock: 8 },
];
