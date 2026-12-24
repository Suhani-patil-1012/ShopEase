import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { Search, ArrowRight, Sparkles, SlidersHorizontal } from "lucide-react";

function Home({ products = [], addToCart, wishlist, toggleWishlist }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [priceRange, setPriceRange] = useState("all");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      let matchesPrice = true;

      if (priceRange === "under1500") {
        matchesPrice = product.price < 1500;
      } else if (priceRange === "1500-3000") {
        matchesPrice = product.price >= 1500 && product.price <= 3000;
      } else if (priceRange === "3000-5000") {
        matchesPrice = product.price > 3000 && product.price <= 5000;
      } else if (priceRange === "above5000") {
        matchesPrice = product.price > 5000;
      }

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortOption === "low-high") {
        return a.price - b.price;
      }

      if (sortOption === "high-low") {
        return b.price - a.price;
      }

      if (sortOption === "newest") {
        return products.indexOf(b) - products.indexOf(a);
      }

      return 0;
    });

  return (
    <div className="home-page">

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

      <section className="trust-strip">
        <div>✦ THOUGHTFULLY CURATED</div>
        <div>✦ QUALITY YOU CAN TRUST</div>
        <div>✦ MADE FOR EVERYDAY LIVING</div>
      </section>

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

        <div className="filter-toolbar">

          <div className="filter-title">
            <SlidersHorizontal size={18} />
            <span>Refine Collection</span>
          </div>

          <div className="filter-controls">

            <div className="filter-group">
              <label htmlFor="price-filter">Price Range</label>

              <select
                id="price-filter"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
              >
                <option value="all">All Prices</option>
                <option value="under1500">Under ₹1,500</option>
                <option value="1500-3000">₹1,500 – ₹3,000</option>
                <option value="3000-5000">₹3,000 – ₹5,000</option>
                <option value="above5000">Above ₹5,000</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="sort-filter">Sort By</label>

              <select
                id="sort-filter"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="default">Featured</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="newest">Recently Added</option>
              </select>
            </div>

          </div>
        </div>

        <div className="product-count">
          Showing {filteredProducts.length} of {products.length} products
        </div>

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
              No products found. Try changing your filters.
            </p>
          )}

        </div>

      </section>
    </div>
  );
}

export default Home;