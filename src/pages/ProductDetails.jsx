import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { ShoppingCart, ArrowLeft, Heart } from "lucide-react";
import Reviews from "../components/Reviews";

function ProductDetails({ products = [], addToCart, wishlist, toggleWishlist }) {
  const { id } = useParams();

  const product = products.find(
  (item) => String(item.id || item._id) === String(id)
);

  const [quantity, setQuantity] = useState(1);

  const wishlisted = product
    ? wishlist.some((item) => item.id === product.id)
    : false;

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <Link to="/">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="product-details-page">

      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Collection
      </Link>

      <div className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-content">

          <span className="section-tag">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <div className="details-price">
            ₹{product.price.toLocaleString("en-IN")}
          </div>

          <p className="details-description">
            {product.description}
          </p>

          <div className="quantity-selector">
            <span>Quantity</span>

            <div>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>

              <span>{quantity}</span>

              <button onClick={() => setQuantity(quantity + 1)}>
                +
              </button>
            </div>
          </div>

          <div className="details-buttons">

            <button
              className="details-add-btn"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              className={`details-wishlist ${wishlisted ? "wishlisted" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              <Heart fill={wishlisted ? "currentColor" : "none"} />
            </button>

          </div>

          <div className="product-benefits">
            <p>✦ Carefully selected products</p>
            <p>✦ Quality you can trust</p>
            <p>✦ Shopping made simple</p>
          </div>

        </div>
      </div>

      <Reviews productId={product.id} />

    </div>
  );
}

export default ProductDetails;