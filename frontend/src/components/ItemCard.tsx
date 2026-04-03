import { useState } from "react";
import { WishlistItem } from "../types";

interface Props {
  item: WishlistItem;
  onDelete: (id: string) => void;
  onCategoryChange: (id: string, category: string) => void;
  categories: string[];
}

function ItemCard({ item, onDelete, onCategoryChange, categories }: Props) {
  const [editingCategory, setEditingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState(item.category);

  const handleCategorySave = () => {
    const trimmed = newCategory.trim();
    if (trimmed && trimmed !== item.category) {
      onCategoryChange(item.id, trimmed);
    }
    setEditingCategory(false);
  };

  return (
    <div className="item-card">
      <div className="card-image">
        {item.image ? (
          <img src={item.image} alt={item.title} loading="lazy" />
        ) : (
          <div className="image-placeholder">No Image</div>
        )}
      </div>

      <div className="card-body">
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="card-title">
          {item.title}
        </a>

        <div className="card-meta">
          {item.price && <span className="card-price">{item.price}</span>}
          <span className="card-domain">{item.domain}</span>
        </div>

        <div className="card-category">
          {editingCategory ? (
            <div className="category-edit">
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCategorySave();
                  if (e.key === "Escape") setEditingCategory(false);
                }}
                list="category-suggestions"
                autoFocus
              />
              <datalist id="category-suggestions">
                {categories.map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
              <button className="btn-sm" onClick={handleCategorySave}>
                Save
              </button>
              <button className="btn-sm btn-ghost" onClick={() => setEditingCategory(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button
              className="category-badge"
              onClick={() => {
                setNewCategory(item.category);
                setEditingCategory(true);
              }}
              title="Click to change category"
            >
              {item.category}
            </button>
          )}
        </div>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(item.id)}
        aria-label="Delete item"
        title="Delete"
      >
        &times;
      </button>
    </div>
  );
}

export default ItemCard;
