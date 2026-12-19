import { Link } from "react-router-dom";
import { Package, CalendarDays, ShoppingBag } from "lucide-react";

function Orders({ orders }) {
  return (
    <div className="orders-page">

      <div className="orders-heading">
        <span>YOUR SHOPPING JOURNEY</span>
        <h1>My Orders</h1>
        <p>All your favourite finds, in one place.</p>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <Package size={55} strokeWidth={1} />

          <h2>No orders yet</h2>

          <p>Your next favourite purchase is waiting for you.</p>

          <Link to="/" className="continue-shopping">
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="orders-list">

          {orders.map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-card-header">

                <div>
                  <span>ORDER ID</span>
                  <h3>{order.id}</h3>
                </div>

                <div className="order-status">
                  Processing
                </div>

              </div>

              <div className="order-meta">
                <span>
                  <CalendarDays size={16} />
                  {new Date(order.date).toLocaleDateString("en-IN")}
                </span>

                <span>
                  <ShoppingBag size={16} />
                  {order.items.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )} items
                </span>
              </div>

              <div className="order-products">

                {order.items.map((item) => (
                  <div className="order-product" key={item.id}>

                    <img src={item.image} alt={item.name} />

                    <div>
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <strong>
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </strong>
                    </div>

                  </div>
                ))}

              </div>

              <div className="order-card-footer">

                <span>
                  Payment: {order.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "Online Payment (Demo)"}
                </span>

                <strong>
                  Total: ₹{order.total.toLocaleString("en-IN")}
                </strong>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Orders;