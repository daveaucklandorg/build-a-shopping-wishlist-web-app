import { WishlistItem } from "../types";
import ItemCard from "./ItemCard";

interface Props {
  items: WishlistItem[];
  onDelete: (id: string) => void;
  onCategoryChange: (id: string, category: string) => void;
  categories: string[];
}

function ItemGrid({ items, onDelete, onCategoryChange, categories }: Props) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>No items yet. Paste a product URL above to get started!</p>
      </div>
    );
  }

  return (
    <div className="item-grid">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onDelete={onDelete}
          onCategoryChange={onCategoryChange}
          categories={categories}
        />
      ))}
    </div>
  );
}

export default ItemGrid;
