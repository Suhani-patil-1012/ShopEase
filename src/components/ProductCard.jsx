import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Eye, X, Star } from "lucide-react";

function ProductCard({ product, addToCart, wishlist, toggleWishlist }) {
  const [showDetails, setShowDetails] = useState(false);

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  const reviews = JSON.parse(
    localStorage.getItem(`shopease-reviews-${product.id}`) || "[]"
  );

  const averageRating = reviews.length
    ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : null;

  return (
    <>
      <div className="product-card">
        <div className="product-image">
          <img src={product.image} alt={product.name} />

          <button
            className={`wishlist-btn ${isWishlisted ? "wishlisted" : ""}`}
            onClick={() => toggleWishlist(product)}
            aria-label="Toggle wishlist"
          >
            <Heart
              size={19}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>

          <button
            className="quick-view-btn"
            onClick={() => setShowDetails(true)}
          >
            <Eye size={16} />
            Quick View
          </button>
        </div>

        <div className="product-details">
          <span className="product-category">
            {product.category}
          </span>

          <span
  className={`stock-badge ${
    (product.stock ?? 0) === 0
      ? "out-of-stock"
      : product.stock <= 5
      ? "low-stock"
      : "in-stock"
  }`}
>
  {(product.stock ?? 0) === 0
    ? "Out of Stock"
    : product.stock <= 5
    ? `Only ${product.stock} left`
    : "In Stock"}
</span>

          <h3>
            <Link to={`/product/${product.id}`}>
              {product.name}
            </Link>
          </h3>

          <p>{product.description}</p>

          <div className="product-rating">
            {averageRating ? (
              <>
                <Star size={15} fill="#b58b55" color="#b58b55" />
                <strong>{averageRating}</strong>
                <span>({reviews.length} reviews)</span>
              </>
            ) : (
              <span>No reviews yet</span>
            )}
          </div>

          <div className="product-bottom">
            <span className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <button
  className="add-cart-btn"
  onClick={() => addToCart(product)}
  disabled={(product.stock ?? 0) === 0}
  style={{
    opacity: (product.stock ?? 0) === 0 ? 0.5 : 1,
    cursor: (product.stock ?? 0) === 0 ? "not-allowed" : "pointer",
  }}
>
  <ShoppingCart size={17} />
  {(product.stock ?? 0) === 0 ? "Sold Out" : "Add"}
</button>
          </div>
        </div>
      </div>

      {showDetails && (
        <div
          className="quick-view-overlay"
          onClick={() => setShowDetails(false)}
        >
          <div
            className="quick-view-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setShowDetails(false)}
            >
              <X size={22} />
            </button>

            <img src={product.image} alt={product.name} />

            <div className="quick-view-info">
              <span className="product-category">
                {product.category}
              </span>

              

              <h2>{product.name}</h2>

              <p>{product.description}</p>

              <h3>
                ₹{product.price.toLocaleString("en-IN")}
              </h3>

              <button
  className="add-cart-btn"
  disabled={(product.stock ?? 0) === 0}
  style={{
    opacity: (product.stock ?? 0) === 0 ? 0.5 : 1,
    cursor: (product.stock ?? 0) === 0 ? "not-allowed" : "pointer",
  }}
  onClick={() => {
    if ((product.stock ?? 0) > 0) {
      addToCart(product);
      setShowDetails(false);
    }
  }}
>
  <ShoppingCart size={18} />
  {(product.stock ?? 0) === 0 ? "Sold Out" : "Add to Cart"}
</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;