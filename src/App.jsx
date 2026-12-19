import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

function App() {
  // CART STATE
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("shopease-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
  return JSON.parse(localStorage.getItem("shopease-logged-in-user")) || null;
});

  const handleLogin = (user) => {
  localStorage.setItem("shopease-logged-in-user", JSON.stringify(user));
  setCurrentUser(user);
};

const handleLogout = () => {
  localStorage.removeItem("shopease-logged-in-user");
  setCurrentUser(null);
};

const handleUpdateProfile = (updatedData) => {
  const updatedUser = {
    ...currentUser,
    ...updatedData,
  };

  setCurrentUser(updatedUser);

  localStorage.setItem(
    "shopease-logged-in-user",
    JSON.stringify(updatedUser)
  );

  localStorage.setItem(
    "shopease-user",
    JSON.stringify(updatedUser)
  );
};

  // WISHLIST STATE
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("shopease-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [orders, setOrders] = useState(() => {
  const savedOrders = localStorage.getItem("shopease-orders");
  return savedOrders ? JSON.parse(savedOrders) : [];
});

const [latestOrder, setLatestOrder] = useState(null);

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("shopease-cart", JSON.stringify(cart));
  }, [cart]);

  // SAVE WISHLIST
  useEffect(() => {
    localStorage.setItem("shopease-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
  localStorage.setItem("shopease-orders", JSON.stringify(orders));
}, [orders]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  // UPDATE CART QUANTITY
  const updateQuantity = (id, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // TOGGLE WISHLIST
  const toggleWishlist = (product) => {
    setWishlist((currentWishlist) => {
      const alreadySaved = currentWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadySaved) {
        return currentWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...currentWishlist, product];
    });
  };

  const placeOrder = (orderDetails) => {
  const newOrder = {
    ...orderDetails,
    id: "SE" + Date.now(),
  };

  setOrders((currentOrders) => [
    newOrder,
    ...currentOrders,
  ]);

  setLatestOrder(newOrder);
  setCart([]);
};

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} 
      currentUser={currentUser}
  handleLogout={handleLogout}/>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />

        <Route
  path="/login"
  element={<Login onLogin={handleLogin} />}
/>

<Route
  path="/signup"
  element={<Signup />}
/>

<Route
  path="/profile"
  element={
    <Profile
      currentUser={currentUser}
      onUpdateProfile={handleUpdateProfile}
    />
  }
/>

        <Route
  path="/orders"
  element={<Orders orders={orders} />}
/>

        <Route
  path="/order-success"
  element={
    <OrderSuccess order={latestOrder || orders[0] || null} />
  }
/>

        <Route
  path="/checkout"
  element={
    <Checkout
      cart={cart}
      placeOrder={placeOrder}
    />
  }
/>

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />
        <Route
  path="/wishlist"
  element={
    <Wishlist
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
      addToCart={addToCart}
    />
  }
/>

        <Route
          path="/product/:id"
          element={
            <ProductDetails
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;