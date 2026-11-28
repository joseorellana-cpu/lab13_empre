// The category filter. The options come from the API (props), they are never written in the code.
export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <div className="category-filter" role="group" aria-label="Filtrar por categoría">
      <button type="button" className={value === "" ? "chip chip-on" : "chip"} onClick={() => onChange("")}>
        Todas
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={String(value) === String(category.id) ? "chip chip-on" : "chip"}
          title={category.description}
          onClick={() => onChange(String(category.id))}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
