import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Search, ArrowRight, Sparkles } from "lucide-react";

function Home({ addToCart, wishlist, toggleWishlist }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Electronics", "Fashion", "Home"];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">

          <div className="hero-label">
            <Sparkles size={15} />
            <span>THE ART OF EVERYDAY LIVING</span>
          </div>

          <h1>
            Find Your
            <br />
            <span>Everyday</span>
            <br />
            Extraordinary.
          </h1>

          <p>
            Thoughtfully selected essentials, timeless styles
            and little things that make life beautiful.
          </p>

          <a href="#products" className="hero-cta">
            Explore Collection
            <ArrowRight size={18} />
          </a>

          <div className="hero-note">
            CURATED WITH CARE. CHOSEN BY YOU.
          </div>

        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div>✦ THOUGHTFULLY CURATED</div>
        <div>✦ QUALITY YOU CAN TRUST</div>
        <div>✦ MADE FOR EVERYDAY LIVING</div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section" id="products">

        <div className="section-heading">
          <div>
            <span className="section-tag">THE SHOPEASE EDIT</span>
            <h2>Find Your Favourites.</h2>
            <p className="section-description">
              A collection of things worth bringing home.
            </p>
          </div>

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* CATEGORIES */}
        <div className="category-list" id="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active-category" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
  key={product.id}
  product={product}
  addToCart={addToCart}
  wishlist={wishlist}
  toggleWishlist={toggleWishlist}
/>
            ))
          ) : (
            <p className="no-products">
              No products found. Try another search.
            </p>
          )}

        </div>
      </section>
    </div>
  );
}

export default Home;