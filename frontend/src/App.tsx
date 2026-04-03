import { useState, useEffect, useCallback } from "react";
import { WishlistItem } from "./types";
import { fetchItems, addItem, deleteItem, updateItemCategory, fetchCategories } from "./api";
import AddItemForm from "./components/AddItemForm";
import CategoryFilter from "./components/CategoryFilter";
import ItemGrid from "./components/ItemGrid";

function App() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [itemsData, catsData] = await Promise.all([
        fetchItems(selectedCategory || undefined),
        fetchCategories(),
      ]);
      setItems(itemsData);
      setCategories(catsData);
    } catch {
      setError("Failed to load items");
    }
  }, [selectedCategory]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAdd = async (url: string) => {
    setError("");
    const item = await addItem(url);
    setItems((prev) => [item, ...prev]);
    const cats = await fetchCategories();
    setCategories(cats);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      const cats = await fetchCategories();
      setCategories(cats);
    } catch {
      setError("Failed to delete item");
    }
  };

  const handleCategoryChange = async (id: string, category: string) => {
    try {
      const updated = await updateItemCategory(id, category);
      setItems((prev) => prev.map((i) => (i.id === id ? updated : i)));
      const cats = await fetchCategories();
      setCategories(cats);
    } catch {
      setError("Failed to update category");
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Shopping Wishlist</h1>
        <p className="subtitle">Save products from any store</p>
      </header>

      <main className="app-main">
        <AddItemForm onAdd={handleAdd} />

        {error && <div className="error-banner">{error}</div>}

        <div className="toolbar">
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onChange={setSelectedCategory}
          />
          <span className="item-count">
            {items.length} item{items.length !== 1 ? "s" : ""}
          </span>
        </div>

        <ItemGrid
          items={items}
          onDelete={handleDelete}
          onCategoryChange={handleCategoryChange}
          categories={categories}
        />
      </main>
    </div>
  );
}

export default App;
