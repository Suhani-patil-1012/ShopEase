import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  ArrowUpRight,
  Search,
  UserRound,
  IndianRupee,
  ArrowLeft,
} from "lucide-react";

function Customers({ orders = [] }) {
  const [search, setSearch] = useState("");
const [selectedCustomer, setSelectedCustomer] = useState(null);

  const customers = JSON.parse(
    localStorage.getItem("shopease-users") || "[]"
  );

  const customerData = customers.map((customer) => {
    const customerOrders = orders.filter(
      (order) =>
        order.email?.toLowerCase() === customer.email?.toLowerCase()
    );

    const totalSpent = customerOrders.reduce(
      (total, order) => total + Number(order.total || 0),
      0
    );

    return {
      ...customer,
      totalOrders: customerOrders.length,
      totalSpent,
    };
  });

  const filteredCustomers = customerData.filter(
    (customer) =>
      customer.name?.toLowerCase().includes(search.toLowerCase()) ||
      customer.email?.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = customerData.reduce(
    (total, customer) => total + customer.totalSpent,
    0
  );

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>ShopEase</span>
          <small>ADMIN PANEL</small>
        </div>

        <div className="admin-menu-label">MAIN MENU</div>

        <nav className="admin-nav">
          <Link to="/admin" className="admin-nav-link">
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link to="/admin/products" className="admin-nav-link">
            <Package size={19} />
            Products
          </Link>

          <Link to="/admin/orders" className="admin-nav-link">
            <ShoppingBag size={19} />
            Orders
          </Link>

          <Link
            to="/admin/customers"
            className="admin-nav-link active"
          >
            <Users size={19} />
            Customers
          </Link>

          <Link to="/admin/analytics" className="admin-nav-link">
            <ChartNoAxesCombined size={19} />
            Analytics
          </Link>
        </nav>

        <div className="admin-sidebar-bottom">
          <Link to="/" className="admin-nav-link">
            <ArrowUpRight size={19} />
            Visit Store
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <span className="admin-welcome">CUSTOMER MANAGEMENT</span>
            <h1>Customers</h1>
            <p>Manage and monitor your registered customers.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Store Manager</span>
            </div>
          </div>
        </header>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <span>Total Customers</span>
              <div className="admin-stat-icon">
                <Users size={21} />
              </div>
            </div>
            <h2>{customers.length}</h2>
            <p>Registered accounts</p>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <span>Customers with Orders</span>
              <div className="admin-stat-icon">
                <ShoppingBag size={21} />
              </div>
            </div>
            <h2>
              {customerData.filter((customer) => customer.totalOrders > 0).length}
            </h2>
            <p>Customers who purchased</p>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <span>Total Customer Spending</span>
              <div className="admin-stat-icon">
                <IndianRupee size={21} />
              </div>
            </div>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
            <p>Combined order value</p>
          </div>
        </section>

        <section className="admin-panel customers-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>All Customers</h2>
              <p>{filteredCustomers.length} customers found</p>
            </div>
            <UserRound size={23} />
          </div>

          <div className="customer-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by customer name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="customer-table-wrapper">
            <table className="customer-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Registered On</th>
                  <th>Total Orders</th>
                  <th>Total Spent</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id || customer.email}>
                      <td>
                        <div className="customer-info">
                          <div className="customer-avatar">
                            {customer.name?.charAt(0).toUpperCase() || "C"}
                          </div>
                          <div>
                            <strong>{customer.name}</strong>
                            <span>{customer.email}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        {customer.createdAt
                          ? new Date(customer.createdAt).toLocaleDateString("en-IN")
                          : "Not available"}
                      </td>

                      <td>
                        <span className="customer-order-count">
                          {customer.totalOrders}
                        </span>
                      </td>

                      <td>
  <button
    className="customer-view-btn"
    onClick={() => setSelectedCustomer(customer)}
  >
    View Details
  </button>
</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="customer-empty">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {selectedCustomer && (
  <div className="customer-details-panel">
    <div className="customer-details-heading">
      <div>
        <span>CUSTOMER PROFILE</span>
        <h2>{selectedCustomer.name}</h2>
        <p>{selectedCustomer.email}</p>
      </div>

      <button
        className="customer-close-btn"
        onClick={() => setSelectedCustomer(null)}
      >
        Close ✕
      </button>
    </div>

    <div className="customer-details-stats">
      <div>
        <span>Total Orders</span>
        <h3>{selectedCustomer.totalOrders}</h3>
      </div>

      <div>
        <span>Total Spent</span>
        <h3>
          ₹{selectedCustomer.totalSpent.toLocaleString("en-IN")}
        </h3>
      </div>

      <div>
        <span>Registered On</span>
        <h3>
          {selectedCustomer.createdAt
            ? new Date(selectedCustomer.createdAt).toLocaleDateString("en-IN")
            : "Not available"}
        </h3>
      </div>
    </div>

    <h3 className="customer-history-title">Order History</h3>

    {orders.filter(
      (order) =>
        order.email?.toLowerCase() ===
        selectedCustomer.email?.toLowerCase()
    ).length > 0 ? (
      orders
        .filter(
          (order) =>
            order.email?.toLowerCase() ===
            selectedCustomer.email?.toLowerCase()
        )
        .map((order) => (
          <div className="customer-order-card" key={order.id}>
            <div>
              <strong>Order #{order.id}</strong>
              <span>
                {order.date
                  ? new Date(order.date).toLocaleDateString("en-IN")
                  : "Date unavailable"}
              </span>
            </div>

            <strong>
              ₹{Number(order.total || 0).toLocaleString("en-IN")}
            </strong>
          </div>
        ))
    ) : (
      <p className="customer-no-orders">
        This customer hasn't placed any orders yet.
      </p>
    )}
  </div>
)}

          <Link to="/admin" className="customer-back-link">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </section>

        <div className="admin-footer">
          ShopEase Admin Dashboard · Customer Management
        </div>
      </main>
    </div>
  );
}

export default Customers;