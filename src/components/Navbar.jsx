export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">Travel Tales</div>
        <div className="nav-actions">
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#destinations">Destinations</a>
            <a href="#blogs">Blogs</a>
          </nav>
          <button className="nav-cta" aria-label="Subscribe">Subscribe</button>
        </div>
      </div>
    </header>
  );
}
