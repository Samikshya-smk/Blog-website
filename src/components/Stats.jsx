export default function Stats({ totals }) {
  const items = [
    { label: "Views", value: totals.totalViews.toLocaleString() },
    { label: "Comments", value: totals.totalComments.toLocaleString() },
    { label: "Blogs", value: totals.totalBlogs.toLocaleString() },
  ];

  return (
    <section className="stats">
      <div className="container stats-grid">
        {items.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}