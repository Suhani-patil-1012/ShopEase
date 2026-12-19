import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Eye, X } from "lucide-react";

function ProductCard({ product, addToCart, wishlist, toggleWishlist }) {
  const [showDetails, setShowDetails] = useState(false);

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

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

          <h3>
            <Link to={`/product/${product.id}`}>
              {product.name}
            </Link>
          </h3>

          <p>{product.description}</p>

          <div className="product-bottom">
            <span className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <button
              className="add-cart-btn"
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={17} />
              Add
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
                onClick={() => {
                  addToCart(product);
                  setShowDetails(false);
                }}
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;