import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";

function Wishlist({ wishlist, toggleWishlist, addToCart }) {
  return (
    <div className="wishlist-page">

      <div className="wishlist-heading">
        <span>YOUR PERSONAL COLLECTION</span>
        <h1>My Wishlist</h1>
        <p>All the little things you've fallen in love with.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist">
          <Heart size={55} strokeWidth={1} />

          <h2>Your wishlist is waiting.</h2>

          <p>Save your favourite finds and they'll appear here.</p>

          <Link to="/" className="continue-shopping">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">

          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>

              <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} />
              </Link>

              <div className="wishlist-card-info">

                <span>{product.category}</span>

                <h3>
                  <Link to={`/product/${product.id}`}>
                    {product.name}
                  </Link>
                </h3>

                <h4>
                  ₹{product.price.toLocaleString("en-IN")}
                </h4>

                <div className="wishlist-card-actions">

                  <button
                    className="wishlist-add-btn"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </button>

                  <button
                    className="wishlist-remove-btn"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Wishlist;