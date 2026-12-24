
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Admin from "./pages/Admin";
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
import Customers from "./pages/Customers";
import AdminOrders from "./pages/AdminOrders";
import Analytics from "./pages/Analytics";
const API_URL = "https://shopease-1dt0.onrender.com";

import AdminProducts from "./pages/AdminProducts";

function App() {
  // PRODUCT STATE
const [products, setProducts] = useState([]);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/products`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      setProducts(
        data.map((product) => ({
          ...product,
          id: product._id,
        }))
      );

    } catch (error) {
      console.error("Product fetching error:", error);
    }
  };

  fetchProducts();
}, []);

  // CART STATE
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("shopease-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // USER STATE
  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("shopease-logged-in-user")) || null;
  });

  const handleLogin = (user) => {
    localStorage.setItem("shopease-logged-in-user", JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
  localStorage.removeItem("shopease-logged-in-user");
  localStorage.removeItem("shopease-user");
  localStorage.removeItem("shopease-token");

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

  // ORDER STATE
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

  // SAVE ORDERS
  useEffect(() => {
    localStorage.setItem("shopease-orders", JSON.stringify(orders));
  }, [orders]);

// ADD PRODUCT
const handleAddProduct = async (newProduct) => {
  const response = await fetch(
    `${API_URL}/api/products`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("shopease-token")}`,
      },
      body: JSON.stringify(newProduct),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    alert(data.message || "Unable to add product.");
    return false;
  }

  setProducts((currentProducts) => [
    ...currentProducts,
    { ...data.product, id: data.product._id },
  ]);

  alert("Product added successfully!");
  return true;
};

// UPDATE PRODUCT
const handleUpdateProduct = async (updatedProduct) => {
  const response = await fetch(
    `${API_URL}/api/products/${updatedProduct.id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("shopease-token")}`,
      },
      body: JSON.stringify(updatedProduct),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    alert(data.message || "Unable to update product.");
    return false;
  }

  setProducts((currentProducts) =>
    currentProducts.map((product) =>
      product.id === updatedProduct.id
        ? { ...data.product, id: data.product._id }
        : product
    )
  );

  alert("Product updated successfully!");
  return true;
};

// DELETE PRODUCT
const handleDeleteProduct = async (productId) => {
  const response = await fetch(
    `${API_URL}/api/products/${productId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("shopease-token")}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    alert(data.message || "Unable to delete product.");
    return false;
  }

  setProducts((currentProducts) =>
    currentProducts.filter((product) => product.id !== productId)
  );

  alert("Product deleted successfully!");
  return true;
};

  // ADD TO CART
  const addToCart = (product) => {
  const currentProduct = products.find(
    (item) => item.id === product.id
  );

  const availableStock = currentProduct?.stock ?? product.stock ?? 0;

  if (availableStock <= 0) {
    alert("Sorry! This product is out of stock.");
    return;
  }

  setCart((currentCart) => {
    const existingItem = currentCart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      if (existingItem.quantity >= availableStock) {
        alert(`Only ${availableStock} items are available in stock.`);
        return currentCart;
      }

      return currentCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...currentCart, { ...currentProduct, quantity: 1 }];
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
  const currentProduct = products.find(
    (product) => product.id === id
  );

  const availableStock = currentProduct?.stock ?? 0;

  setCart((currentCart) =>
    currentCart
      .map((item) => {
        if (item.id !== id) return item;

        const newQuantity = item.quantity + change;

        if (newQuantity > availableStock) {
          alert(`Only ${availableStock} items are available in stock.`);
          return item;
        }

        return { ...item, quantity: newQuantity };
      })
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

  // PLACE ORDER
  const placeOrder = (orderDetails) => {
  const orderedItems = orderDetails.items || cart;

  // Deduct purchased quantities from product inventory
  setProducts((currentProducts) =>
    currentProducts.map((product) => {
      const orderedItem = orderedItems.find(
        (item) => item.id === product.id
      );

      if (orderedItem) {
        return {
          ...product,
          stock: Math.max(
            0,
            (product.stock ?? 0) - orderedItem.quantity
          ),
        };
      }

      return product;
    })
  );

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
  // UPDATE ORDER STATUS
  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <Navbar
        cartCount={cartCount}
        currentUser={currentUser}
        handleLogout={handleLogout}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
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
              products={products}
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          }
        />

        <Route
          path="/admin"
          element={
            <Admin
              orders={orders}
              products={products}
            />
          }
        />

        <Route
  path="/admin/products"
  element={
    <AdminProducts
      products={products}
      onAddProduct={handleAddProduct}
      onUpdateProduct={handleUpdateProduct}
      onDeleteProduct={handleDeleteProduct}
    />
  }
/>

        <Route
          path="/admin/customers"
          element={<Customers orders={orders} />}
        />

        <Route
          path="/admin/orders"
          element={
            <AdminOrders
              orders={orders}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          }
        />

        <Route
  path="/admin/analytics"
  element={
    <Analytics
      orders={orders}
      products={products}
    />
  }
/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
