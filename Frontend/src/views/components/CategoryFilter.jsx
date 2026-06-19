import { CATEGORIES } from "../../models/constants";

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => (
  <div className="mb-8 animate-slide-up">
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-content-muted">
        Browse by Category
      </h2>
      {selectedCategory && (
        <button
          type="button"
          onClick={() => onSelectCategory("")}
          className="text-xs font-medium text-accent transition-colors duration-300 hover:text-accent-hover"
        >
          Clear filter
        </button>
      )}
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelectCategory("")}
        className={`category-pill ${!selectedCategory ? "category-pill-active" : ""}`}
      >
        <i className="bi bi-grid text-xs" />
        All
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onSelectCategory(category)}
          className={`category-pill ${
            selectedCategory === category ? "category-pill-active" : ""
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  </div>
);

export default CategoryFilter;
