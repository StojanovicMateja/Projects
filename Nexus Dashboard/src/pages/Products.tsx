import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X, Download, Package } from "lucide-react";
import { products as initialProducts } from "../data/products";
import type { Product } from "../types/product";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useToast } from "../hooks/useToast";
import { fetchApiProducts } from "../services/api";

type SortOrder = "default" | "asc" | "desc";

const inputClass = "w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20";
const buttonClass = "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";

function Products() {
  // Podaci se cuvaju u browseru i ostaju nakon osvezavanja stranice.
  const [products, setProducts] = useLocalStorage<Product[]>("nexus-products", initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Electronics");
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("");
  const [formError, setFormError] = useState("");
  const [apiLoading, setApiLoading] = useState(false);
  const { showToast } = useToast();

  // Filtriranje i sortiranje su izvedeni podaci; originalni niz ne menjamo.
  const filteredProducts = useMemo(() => products
    .filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => sortOrder === "asc" ? a.price - b.price : sortOrder === "desc" ? b.price - a.price : 0),
  [products, search, category, sortOrder]);

  const resetForm = () => {
    setNewName(""); setNewCategory("Electronics"); setNewPrice(""); setNewStock("");
    setFormError(""); setEditingId(null); setShowForm(false);
  };

  const handleEditProduct = (product: Product) => {
    setEditingId(product.id);
    setNewName(product.name); setNewCategory(product.category);
    setNewPrice(String(product.price)); setNewStock(String(product.stock));
    setFormError(""); setShowForm(true);
  };

  const handleSaveProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const price = Number(newPrice);
    const stock = Number(newStock);
    if (!newName.trim() || newPrice.trim() === "" || newStock.trim() === "" ||
      !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      setFormError("Unesi naziv, cenu vecu od nule i ceo broj zaliha koji nije negativan.");
      return;
    }

    if (editingId !== null) {
      setProducts((current) => current.map((item) => item.id === editingId
        ? { ...item, name: newName.trim(), category: newCategory, price, stock } : item));
      showToast("Proizvod je uspesno izmenjen.");
    } else {
      const nextId = Math.max(0, ...products.map((item) => item.id)) + 1;
      setProducts((current) => [...current, { id: nextId, name: newName.trim(), category: newCategory, price, stock }]);
      showToast("Novi proizvod je dodat.");
    }
    resetForm();
  };

  const handleConfirmDelete = () => {
    if (!productToDelete) return;
    setProducts((current) => current.filter((item) => item.id !== productToDelete.id));
    if (editingId === productToDelete.id) resetForm();
    showToast(`Proizvod "${productToDelete.name}" je obrisan.`, "info");
    setProductToDelete(null);
  };

  // Uvozimo proizvode sa javnog API-ja i prilagodjavamo ih nasem Product tipu.
  const handleImportFromApi = async () => {
    setApiLoading(true);
    try {
      const remoteProducts = await fetchApiProducts();
      const mapped: Product[] = remoteProducts.map((item) => ({
        id: 100000 + item.id,
        name: item.title,
        category: item.category,
        price: item.price,
        stock: item.stock,
      }));
      setProducts((current) => {
        const existingIds = new Set(current.map((item) => item.id));
        return [...current, ...mapped.filter((item) => !existingIds.has(item.id))];
      });
      showToast(`Ucitano ${mapped.length} proizvoda sa demo API-ja.`);
    } catch {
      showToast("API trenutno nije dostupan. Proveri internet konekciju.", "error");
    } finally {
      setApiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Products</h1>
          <p className="mt-2 text-slate-400">Upravljanje proizvodima i zalihama.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleImportFromApi} disabled={apiLoading} className={`${buttonClass} border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700`}>
            <Download size={17} /> {apiLoading ? "Ucitavanje..." : "Import API"}
          </button>
          <button type="button" onClick={() => { if (showForm) resetForm(); else { setEditingId(null); setShowForm(true); } }} className={`${buttonClass} bg-violet-600 text-white hover:bg-violet-700`}>
            <Plus size={18} /> {showForm ? "Cancel" : "Add Product"}
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSaveProduct} className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-5 text-xl font-semibold text-white">{editingId !== null ? "Edit Product" : "Add New Product"}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-400">Product name
              <input className={inputClass} value={newName} onChange={(event) => setNewName(event.target.value)} placeholder="Enter product name" />
            </label>
            <label className="space-y-2 text-sm text-slate-400">Category
              <select className={inputClass} value={newCategory} onChange={(event) => setNewCategory(event.target.value)}>
                <option>Electronics</option><option>Audio</option><option>Accessories</option><option>Monitors</option>
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-400">Price (€)
              <input className={inputClass} type="number" min="0.01" step="0.01" value={newPrice} onChange={(event) => setNewPrice(event.target.value)} placeholder="499" />
            </label>
            <label className="space-y-2 text-sm text-slate-400">Stock
              <input className={inputClass} type="number" min="0" step="1" value={newStock} onChange={(event) => setNewStock(event.target.value)} placeholder="15" />
            </label>
          </div>
          {formError && <p role="alert" className="mt-4 text-sm text-red-400">{formError}</p>}
          <button type="submit" className={`${buttonClass} mt-5 bg-violet-600 text-white hover:bg-violet-700`}>{editingId !== null ? "Update Product" : "Save Product"}</button>
        </form>
      )}

      <section className="rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_190px_210px_auto]">
          <div className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-800 px-3">
            <Search size={18} className="shrink-0 text-slate-400" />
            <input aria-label="Search products" type="search" placeholder="Search products..." value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-500" />
          </div>
          <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)} className={inputClass}>
            <option value="All">All categories</option>
            {Array.from(new Set(products.map((product) => product.category))).sort().map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select aria-label="Sort by price" value={sortOrder} onChange={(event) => setSortOrder(event.target.value as SortOrder)} className={inputClass}>
            <option value="default">Default sorting</option><option value="asc">Price: Low to High</option><option value="desc">Price: High to Low</option>
          </select>
          <p className="self-center text-sm text-slate-400">{filteredProducts.length} products</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-170 text-left">
            <thead className="border-b border-slate-800 text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="px-4 py-4">Product</th><th className="px-4 py-4">Category</th><th className="px-4 py-4">Price</th><th className="px-4 py-4">Stock</th><th className="px-4 py-4">Actions</th></tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-slate-800/70 text-sm text-white last:border-0">
                  <td className="px-4 py-4 font-medium"><div className="flex items-center gap-3"><span className="rounded-lg bg-violet-500/10 p-2 text-violet-400"><Package size={17}/></span>{product.name}</div></td>
                  <td className="px-4 py-4 text-slate-400">{product.category}</td>
                  <td className="px-4 py-4">€{product.price.toLocaleString("en-US")}</td>
                  <td className="px-4 py-4"><span className={product.stock < 10 ? "text-amber-400" : "text-slate-300"}>{product.stock}</span></td>
                  <td className="px-4 py-4"><div className="flex gap-2">
                    <button type="button" aria-label={`Edit ${product.name}`} onClick={() => handleEditProduct(product)} className="rounded-lg bg-violet-500/10 p-2 text-violet-400 hover:bg-violet-500/20"><Pencil size={16}/></button>
                    <button type="button" aria-label={`Delete ${product.name}`} onClick={() => setProductToDelete(product)} className="rounded-lg bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"><Trash2 size={16}/></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && <p className="py-10 text-center text-sm text-slate-500">No products found.</p>}
        </div>
      </section>

      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div role="alertdialog" aria-modal="true" aria-labelledby="delete-title" className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <div className="mb-4 flex justify-between"><span className="rounded-full bg-red-500/10 p-3 text-red-400"><Trash2 size={22}/></span><button type="button" onClick={() => setProductToDelete(null)} aria-label="Close dialog" className="text-slate-400 hover:text-white"><X/></button></div>
            <h2 id="delete-title" className="text-xl font-semibold text-white">Delete Product</h2>
            <p className="mt-3 text-sm text-slate-400">Da li sigurno zelis da obrises <strong className="text-white">{productToDelete.name}</strong>? Ova akcija se ne moze automatski ponistiti.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setProductToDelete(null)} className={`${buttonClass} border border-slate-700 text-slate-300 hover:bg-slate-800`}>Cancel</button>
              <button type="button" onClick={handleConfirmDelete} className={`${buttonClass} bg-red-600 text-white hover:bg-red-700`}>Delete Product</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Products;
