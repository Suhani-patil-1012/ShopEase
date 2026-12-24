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
  IndianRupee,
  ClipboardList,
} from "lucide-react";

function AdminOrders({ orders = [], onUpdateStatus }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const statuses = [
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id?.toLowerCase().includes(search.toLowerCase()) ||
      order.name?.toLowerCase().includes(search.toLowerCase()) ||
      order.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      (order.status || "Processing") === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalRevenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((total, order) => total + Number(order.total || 0), 0);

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

          <Link to="/admin/orders" className="admin-nav-link active">
            <ShoppingBag size={19} />
            Orders
          </Link>

          <Link to="/admin/customers" className="admin-nav-link">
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
            <span className="admin-welcome">ORDER MANAGEMENT</span>
            <h1>All Orders</h1>
            <p>Track and manage your store orders.</p>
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
              <span>Total Orders</span>
              <ShoppingBag size={21} />
            </div>
            <h2>{orders.length}</h2>
            <p>All received orders</p>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <span>Processing</span>
              <ClipboardList size={21} />
            </div>
            <h2>
              {orders.filter(
                (order) => (order.status || "Processing") === "Processing"
              ).length}
            </h2>
            <p>Awaiting dispatch</p>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <span>Delivered</span>
              <Package size={21} />
            </div>
            <h2>
              {orders.filter((order) => order.status === "Delivered").length}
            </h2>
            <p>Successfully delivered</p>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <span>Revenue</span>
              <IndianRupee size={21} />
            </div>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
            <p>Excluding cancelled orders</p>
          </div>
        </section>

        <section className="admin-panel admin-orders-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Order List</h2>
              <p>{filteredOrders.length} orders found</p>
            </div>
            <ShoppingBag size={23} />
          </div>

          <div className="admin-order-filters">
            <div className="customer-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search order ID, customer or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="customer-table-wrapper">
            <table className="customer-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td><strong>{order.id}</strong></td>

                      <td>
                        <div className="customer-info">
                          <div>
                            <strong>{order.name || "Customer"}</strong>
                            <span>{order.email || "No email"}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        {order.date
                          ? new Date(order.date).toLocaleDateString("en-IN")
                          : "N/A"}
                      </td>

                      <td>
                        {order.items?.reduce(
                          (total, item) => total + item.quantity,
                          0
                        ) || 0}
                      </td>

                      <td>
                        <strong>
                          ₹{Number(order.total || 0).toLocaleString("en-IN")}
                        </strong>
                      </td>

                      <td>
                        <span className={`order-status-badge ${(order.status || "Processing").toLowerCase()}`}>
                          {order.status || "Processing"}
                        </span>
                      </td>

                      <td>
                        <select
                          className="order-status-select"
                          value={order.status || "Processing"}
                          onChange={(e) =>
                            onUpdateStatus(order.id, e.target.value)
                          }
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="customer-empty">
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <div className="admin-footer">
          ShopEase Admin Dashboard · Order Management
        </div>
      </main>
    </div>
  );
}

export default AdminOrders;