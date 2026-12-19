import { Link } from "react-router-dom";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";

function OrderSuccess({ order }) {
  if (!order) {
    return (
      <div className="order-success">
        <h2>No recent order found.</h2>
        <Link to="/">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="order-success">

      <div className="success-card">

        <div className="success-icon">
          <CheckCircle size={65} />
        </div>

        <span className="success-label">ORDER CONFIRMED</span>

        <h1>Thank You for Shopping!</h1>

        <p>
          Your order has been placed successfully.
          We can't wait for your favourites to reach you.
        </p>

        <div className="order-id">
          <span>YOUR ORDER ID</span>
          <h3>{order.id}</h3>
        </div>

        <div className="success-details">
          <div>
            <Package size={21} />
            <span>Items</span>
            <strong>
              {order.items.reduce(
                (total, item) => total + item.quantity,
                0
              )}
            </strong>
          </div>

          <div>
            <ShoppingBag size={21} />
            <span>Order Total</span>
            <strong>
              ₹{order.total.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <div className="delivery-message">
          <strong>Delivering to:</strong>
          <p>{order.customer.name}</p>
          <p>{order.customer.address}, {order.customer.city}</p>
          <p>{order.customer.state} - {order.customer.pincode}</p>
        </div>

        <Link to="/" className="success-home-btn">
          Continue Shopping
        </Link>

      </div>

    </div>
  );
}

export default OrderSuccess;