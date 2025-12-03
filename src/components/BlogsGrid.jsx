import ImageWithFallback from "./ImageWithFallback";

export default function BlogsGrid({ items, heading }) {
  return (
    <section className="blogs" id="blogs">
      <div className="container">
        <h2>{heading}</h2>
        <div className="grid">
          {items.map((b) => (
            <article className="card" key={b.id}>
              <div className="card-media">
                <ImageWithFallback src={b.image} alt={b.title} />
              </div>
              <div className="card-body">
                <h3 className="card-title">{b.title}</h3>
                <div className="card-meta">{b.location}</div>
                <p className="card-summary">{b.summary}</p>
                <div className="card-stats">
                  <span className="badge">{b.views.toLocaleString()} views</span>
                  <span className="badge">{b.comments} comments</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}