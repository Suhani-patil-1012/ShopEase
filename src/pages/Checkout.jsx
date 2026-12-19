import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Truck, CreditCard } from "lucide-react";

function Checkout({ cart, placeOrder }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
  });

  const [error, setError] = useState("");

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = subtotal >= 1999 ? 0 : 99;
  const total = subtotal + delivery;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(form.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    setError("");

    placeOrder({
      customer: form,
      items: cart,
      subtotal,
      delivery,
      total,
      paymentMethod: form.payment,
      date: new Date().toISOString(),
    });

    navigate("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <Link to="/cart" className="back-link">
        <ArrowLeft size={18} /> Back to Cart
      </Link>

      <div className="checkout-heading">
        <span>ALMOST YOURS</span>
        <h1>Complete Your Order</h1>
        <p>A few details and your favourites will be on their way.</p>
      </div>

      <form onSubmit={handleSubmit} className="checkout-layout">

        <div className="checkout-form">

          <section className="checkout-section">
            <h2><MapPin size={19} /> Delivery Information</h2>

            <div className="checkout-input">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="checkout-input">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>

            <div className="checkout-input">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                placeholder="10-digit mobile number"
              />
            </div>

            <div className="checkout-input">
              <label>Full Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                placeholder="House number, street, area"
                rows="3"
              />
            </div>

            <div className="checkout-row">

              <div className="checkout-input">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  placeholder="City"
                />
              </div>

              <div className="checkout-input">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  required
                  placeholder="State"
                />
              </div>

            </div>

            <div className="checkout-input">
              <label>PIN Code</label>
              <input
                type="text"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                required
                placeholder="6-digit PIN code"
              />
            </div>
          </section>

          <section className="checkout-section">
            <h2><CreditCard size={19} /> Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={form.payment === "cod"}
                onChange={handleChange}
              />
              <span>Cash on Delivery</span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="online"
                checked={form.payment === "online"}
                onChange={handleChange}
              />
              <span>Online Payment (Demo)</span>
            </label>

          </section>

          {error && <p className="checkout-error">{error}</p>}

          <button type="submit" className="place-order-btn">
            Place Order · ₹{total.toLocaleString("en-IN")}
          </button>

        </div>

        <aside className="order-summary">
          <h2>Your Order</h2>

          {cart.map((item) => (
            <div className="summary-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h4>{item.name}</h4>
                <p>Qty: {item.quantity}</p>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="summary-line">
            <span><Truck size={15} /> Delivery</span>
            <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>

          <p className="secure-note">
            ✦ A little joy, delivered to your doorstep.
          </p>
        </aside>

      </form>
    </div>
  );
}

export default Checkout;