import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Menu,
  Heart,
  Package,
  User,
  LogOut,
} from "lucide-react";

function Navbar({ cartCount, currentUser, handleLogout }) {
  return (
    <>
      <div className="announcement-bar">
        A LITTLE SOMETHING SPECIAL FOR YOUR EVERYDAY ✦ FREE SHIPPING ON ORDERS ABOVE ₹1999
      </div>

      <nav className="navbar">
        <Link to="/" className="logo">
          SHOP<span>EASE.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="/#products">Shop All</a>
          <a href="/#categories">Categories</a>
        </div>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Search">
            <Search size={20} />
          </button>

          <Link to="/wishlist" className="wishlist-icon">
            <Heart size={21} />
            <span>Wishlist</span>
          </Link>

          <Link to="/orders" className="orders-icon">
            <Package size={21} />
            <span>My Orders</span>
          </Link>

          <Link to="/cart" className="cart-icon">
            <ShoppingBag size={21} />
            <span>({cartCount})</span>
          </Link>

          {currentUser ? (
  <div className="user-nav">
    <Link to="/profile" className="profile-link">
      <User size={19} />
      <span>My Profile</span>
    </Link>

    <span>{currentUser.name.split(" ")[0]}</span>

    <button onClick={handleLogout} className="logout-btn">
      <LogOut size={17} />
      Logout
    </button>
  </div>
          ) : (
            <div className="auth-nav">
              <Link to="/login" className="login-link">
                Login
              </Link>

              <Link to="/signup" className="signup-link">
                Sign Up
              </Link>
            </div>
          )}

          <button className="mobile-menu" aria-label="Menu">
            <Menu size={22} />
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;