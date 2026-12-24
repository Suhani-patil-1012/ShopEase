
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

function AdminProducts({
  products = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const emptyForm = {
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    stock: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAddForm = () => {
    setEditingProduct(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description,
      stock: product.stock ?? 0,
    });
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const productData = {
    ...formData,
    price: Number(formData.price),
    stock: Number(formData.stock),
  };

  try {
    let success;

    if (editingProduct) {
      success = await onUpdateProduct({
        ...editingProduct,
        ...productData,
      });
    } else {
      success = await onAddProduct(productData);
    }

    if (!success) return;

    setShowForm(false);
    setFormData(emptyForm);
    setEditingProduct(null);

  } catch (error) {
    alert("Something went wrong. Please try again.");
  }
};
  const handleDelete = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      onDeleteProduct(productId);
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>ShopEase</h2>
        <p className="admin-label">ADMIN PANEL</p>

        <Link to="/admin">
          <LayoutDashboard size={18} /> Dashboard
        </Link>

        <Link to="/admin/products" className="active">
          <Package size={18} /> Products
        </Link>

        <Link to="/admin/orders">
          <ShoppingBag size={18} /> Orders
        </Link>

        <Link to="/admin/customers">
          <Users size={18} /> Customers
        </Link>
      </aside>

      <main className="admin-main">
        <div className="admin-products-header">
          <div>
            <h1>Product Management</h1>
            <p>Add, edit and manage your store products.</p>
          </div>

          <button className="admin-add-btn" onClick={openAddForm}>
            <Plus size={18} /> Add Product
          </button>
        </div>

        <div className="admin-products-toolbar">
          <div className="admin-product-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span>{filteredProducts.length} products</span>
        </div>

        <div className="admin-products-table">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="admin-product-info">
                      <img src={product.image} alt={product.name} />
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>₹{Number(product.price).toLocaleString("en-IN")}</td>
                  <td>{product.stock ?? 0}</td>
                  <td>
                    <div className="admin-product-actions">
                      <button
                        onClick={() => openEditForm(product)}
                        title="Edit product"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete"
                        onClick={() => handleDelete(product.id)}
                        title="Delete product"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="admin-empty-products">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {showForm && (
          <div className="admin-modal-overlay">
            <div className="admin-product-modal">
              <div className="admin-modal-header">
                <h2>
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>

                <button onClick={() => setShowForm(false)}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Product Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter product name"
                />

                <label>Category</label>
                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Electronics, Fashion, Home"
                />

                <div className="admin-form-row">
                  <div>
                    <label>Price (₹)</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>

                  <div>
                    <label>Stock Quantity</label>
                    <input
                      type="number"
                      name="stock"
                      value={formData.stock}
                      onChange={handleChange}
                      min="0"
                      required
                    />
                  </div>
                </div>

                <label>Product Image URL</label>
                <input
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  placeholder="Paste image URL"
                />

                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="Describe the product..."
                  rows="3"
                />

                <div className="admin-modal-actions">
                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="admin-save-btn">
                    {editingProduct ? "Save Changes" : "Add Product"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminProducts;
