import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Heart,
  Package,
  User,
  LogOut,
} from "lucide-react";

function Navbar({ cartCount, currentUser, handleLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement-bar">
        A LITTLE SOMETHING SPECIAL FOR YOUR EVERYDAY ✦ FREE SHIPPING ON ORDERS ABOVE ₹1999
      </div>

      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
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

          <button
            className="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-dropdown">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <a href="/#products" onClick={closeMenu}>Shop All</a>
            <a href="/#categories" onClick={closeMenu}>Categories</a>
            <Link to="/wishlist" onClick={closeMenu}>Wishlist</Link>
            <Link to="/orders" onClick={closeMenu}>My Orders</Link>
            <Link to="/cart" onClick={closeMenu}>
              My Cart ({cartCount})
            </Link>

            {currentUser ? (
              <>
                <Link to="/profile" onClick={closeMenu}>My Profile</Link>
                <button
                  onClick={() => {
                    closeMenu();
                    handleLogout();
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu}>Login</Link>
                <Link to="/signup" onClick={closeMenu}>Sign Up</Link>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;