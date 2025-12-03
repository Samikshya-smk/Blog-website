export default function FilterBar({ categories, active, onChange }) {
  return (
    <section className="filterbar">
      <div className="container filterbar-inner">
        <div className="chips">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${active === c ? "chip-active" : ""}`}
              onClick={() => onChange(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}