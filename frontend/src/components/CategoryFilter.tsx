interface Props {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
}

function CategoryFilter({ categories, selected, onChange }: Props) {
  return (
    <div className="category-filter">
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
