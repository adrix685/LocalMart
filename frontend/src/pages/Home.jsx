
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">LOCALMART COLLECTION 2026</span>

          <h1>
            Discover Your
            <br />
            Own Style.
          </h1>

          <p className="hero-description">
            Fashion that feels like you. Explore everyday essentials,
            modern outfits and timeless styles.
          </p>

          <Link to="/products" className="shop-btn">
            Explore Collection →
          </Link>
        </div>

        <div className="hero-decoration">
          <span>STYLE</span>
          <span>YOUR</span>
          <span>WAY.</span>
        </div>
      </section>

      {/* Collections Section */}
      <section className="home-collections">

        <div className="collection-heading">
          <span>EXPLORE YOUR STYLE</span>
          <h2>Shop By Collection</h2>
          <p>Find something special for every occasion.</p>
        </div>

        <div className="collection-grid">

          {/* Men's Collection */}
          <div className="collection-card men-collection">
            <div className="collection-content">
              <span>EVERYDAY ESSENTIALS</span>
              <h3>Men's Collection</h3>
              <p>Simple. Modern. Confident.</p>

              <Link to="/products" className="collection-btn">
                Shop Men →
              </Link>
            </div>
          </div>

          {/* Women's Collection */}
          <div className="collection-card women-collection">
            <div className="collection-content">
              <span>NEW SEASON STYLES</span>
              <h3>Women's Collection</h3>
              <p>Elegant looks, endless possibilities.</p>

              <Link to="/products" className="collection-btn">
                Shop Women →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Store Benefits */}
      <section className="home-benefits">
        <div>
          <span>01</span>
          <h3>Easy Shopping</h3>
          <p>A simple and convenient shopping experience.</p>
        </div>

        <div>
          <span>02</span>
          <h3>Everyday Fashion</h3>
          <p>Explore styles for different occasions.</p>
        </div>

        <div>
          <span>03</span>
          <h3>Shop Your Way</h3>
          <p>Find products that match your style.</p>
        </div>
      </section>

    </main>
  );
}

export default Home;
