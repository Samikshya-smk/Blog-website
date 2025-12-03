import ImageWithFallback from "./ImageWithFallback";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-media">
        <ImageWithFallback
          src="/images/nepal%20explore.jpg"
          alt="Nepal Himalayan landscape"
        />
      </div>
      <div className="hero-overlay">
        <h1>Explore Nepal's Wonders</h1>
        <p>From Himalayan trails to heritage cities and serene lakes</p>
      </div>
    </section>
  );
}
