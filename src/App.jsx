
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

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
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {

  // PRODUCT STATE
const [products, setProducts] = useState([]);
const [authLoading, setAuthLoading] = useState(true);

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

// VERIFY LOGGED-IN USER WITH BACKEND
useEffect(() => {
  const verifyUser = async () => {
    const token = localStorage.getItem("shopease-token");

    try {
      if (!token) {
        setCurrentUser(null);
        return;
      }

      const response = await fetch(
        `${API_URL}/api/auth/profile`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Session expired. Please log in again.");
      }

      const data = await response.json();

      const verifiedUser = {
        ...data.user,
        id: data.user._id,
      };

      setCurrentUser(verifiedUser);

      localStorage.setItem(
        "shopease-logged-in-user",
        JSON.stringify(verifiedUser)
      );

    } catch (error) {
      console.error("User verification error:", error);

      localStorage.removeItem("shopease-token");
      localStorage.removeItem("shopease-logged-in-user");
      localStorage.removeItem("shopease-user");

      setCurrentUser(null);

    } finally {
      setAuthLoading(false);
    }
  };

  verifyUser();
}, []);

  // CART STATE
const [cart, setCart] = useState([]);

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
// FETCH LOGGED-IN USER'S CART FROM DATABASE
useEffect(() => {
  const fetchCart = async () => {
    const token = localStorage.getItem("shopease-token");

    if (!currentUser || !token) {
      setCart([]);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch cart.");
      }

      const data = await response.json();

      const formattedCart = data.items
        .filter((item) => item.product)
        .map((item) => ({
          ...item.product,
          id: item.product._id,
          quantity: item.quantity,
        }));

      setCart(formattedCart);
    } catch (error) {
      console.error("Cart fetching error:", error);
    }
  };

  fetchCart();
}, [currentUser]);




  // WISHLIST STATE
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("shopease-wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // ORDER STATE
const [orders, setOrders] = useState([]);

  const [latestOrder, setLatestOrder] = useState(null);

  // FETCH LOGGED-IN CUSTOMER'S ORDERS
useEffect(() => {
  const fetchOrders = async () => {
    const token = localStorage.getItem("shopease-token");

    if (!currentUser || !token) {
      setOrders([]);
      return;
    }

    try {
      const response = await fetch(
        currentUser.role === "admin"
  ? `${API_URL}/api/orders`
  : `${API_URL}/api/orders/my-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch orders.");
      }

      const data = await response.json();

      setOrders(
        data.map((order) => ({
          ...order,
          id: order._id,
          customer: order.shippingAddress,
          date: order.createdAt,
        }))
      );
    } catch (error) {
      console.error("Order fetching error:", error);
    }
  };

  fetchOrders();
}, [currentUser]);
  // SAVE WISHLIST
  useEffect(() => {
    localStorage.setItem("shopease-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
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

  // ADD TO CART - SAVE IN DATABASE
const addToCart = async (product) => {
  const token = localStorage.getItem("shopease-token");

  if (!currentUser || !token) {
    alert("Please log in to add products to your cart.");
    return;
  }

  const currentProduct = products.find(
    (item) => item.id === product.id
  );

  const availableStock = currentProduct?.stock ?? product.stock ?? 0;

  if (availableStock <= 0) {
    alert("Sorry! This product is out of stock.");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/cart/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        productId: currentProduct?._id ?? product.id,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to add product.");
    }

    const formattedCart = data.cart.items
      .filter((item) => item.product)
      .map((item) => ({
        ...item.product,
        id: item.product._id,
        quantity: item.quantity,
      }));

    setCart(formattedCart);

  } catch (error) {
    alert(error.message || "Unable to add product to cart.");
  }
};

  // REMOVE FROM CART - DATABASE
const removeFromCart = async (id) => {
  const token = localStorage.getItem("shopease-token");

  if (!token) return;

  try {
    const response = await fetch(`${API_URL}/api/cart/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to remove product.");
    }

    const formattedCart = data.cart.items
      .filter((item) => item.product)
      .map((item) => ({
        ...item.product,
        id: item.product._id,
        quantity: item.quantity,
      }));

    setCart(formattedCart);
  } catch (error) {
    alert(error.message || "Unable to remove product.");
  }
};

  // UPDATE CART QUANTITY - DATABASE
const updateQuantity = async (id, change) => {
  const token = localStorage.getItem("shopease-token");

  if (!token) return;

  const currentItem = cart.find((item) => item.id === id);

  if (!currentItem) return;

  const newQuantity = currentItem.quantity + change;

  if (newQuantity <= 0) {
    removeFromCart(id);
    return;
  }

  const currentProduct = products.find(
    (product) => product.id === id
  );

  const availableStock = currentProduct?.stock ?? 0;

  if (newQuantity > availableStock) {
    alert(`Only ${availableStock} items are available in stock.`);
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/cart/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ quantity: newQuantity }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to update quantity.");
    }

    const formattedCart = data.cart.items
      .filter((item) => item.product)
      .map((item) => ({
        ...item.product,
        id: item.product._id,
        quantity: item.quantity,
      }));

    setCart(formattedCart);
  } catch (error) {
    alert(error.message || "Unable to update quantity.");
  }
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
const placeOrder = async (orderDetails) => {
  const token = localStorage.getItem("shopease-token");

  if (!token) {
    throw new Error("Please log in to place an order.");
  }

  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      items: orderDetails.items,
      total: orderDetails.total,
      paymentMethod: orderDetails.paymentMethod,
      shippingAddress: orderDetails.customer,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to place order.");
  }
  // CLEAR CART FROM DATABASE AFTER SUCCESSFUL ORDER
const clearCartResponse = await fetch(`${API_URL}/api/cart/clear`, {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

if (!clearCartResponse.ok) {
  console.error("Order placed, but database cart could not be cleared.");
}

  setLatestOrder({
    ...data,
    id: data._id,
    customer: data.shippingAddress,
    date: data.createdAt,
  });

  setCart([]);

  return data;
};
  // UPDATE ORDER STATUS
const handleUpdateOrderStatus = async (orderId, newStatus) => {
  try {
    const token = localStorage.getItem("shopease-token");

    const response = await fetch(
      `${API_URL}/api/orders/${orderId}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update order status.");
    }

    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: data.status }
          : order
      )
    );

  } catch (error) {
    alert(error.message || "Unable to update order status.");
  }
};

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>

    <ScrollToTop />

    {/* Your existing Navbar, Routes and Footer */}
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
    authLoading ? (
  null
) : !currentUser ? (
      <Navigate to="/login" replace />
    ) : currentUser.role !== "admin" ? (
      <Navigate to="/" replace />
    ) : (
      <Admin
        orders={orders}
        products={products}
      />
    )
  }
/>

        <Route
  path="/admin/products"
  element={
    authLoading ? (
  null
) : !currentUser ? (
      <Navigate to="/login" replace />
    ) : currentUser.role !== "admin" ? (
      <Navigate to="/" replace />
    ) : (
      <AdminProducts
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    )
  }
/>

<Route
  path="/admin/customers"
  element={
    authLoading ? (
  null
) : !currentUser ? (
      <Navigate to="/login" replace />
    ) : currentUser.role !== "admin" ? (
      <Navigate to="/" replace />
    ) : (
      <Customers orders={orders} />
    )
  }
/>

<Route
  path="/admin/orders"
  element={
    authLoading ? (
  null
) : !currentUser ? (
      <Navigate to="/login" replace />
    ) : currentUser.role !== "admin" ? (
      <Navigate to="/" replace />
    ) : (
      <AdminOrders
        orders={orders}
        onUpdateStatus={handleUpdateOrderStatus}
      />
    )
  }
/>

<Route
  path="/admin/analytics"
  element={
    authLoading ? (
  null
) : !currentUser ? (
      <Navigate to="/login" replace />
    ) : currentUser.role !== "admin" ? (
      <Navigate to="/" replace />
    ) : (
      <Analytics
        orders={orders}
        products={products}
      />
    )
  }
/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
