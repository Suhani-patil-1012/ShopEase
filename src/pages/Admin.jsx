
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  Settings,
  ArrowUpRight,
  IndianRupee,
  ShoppingCart,
  UserRound,
  TrendingUp,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function Admin({ orders = [], products = [] }) {
  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const totalOrders = orders.length;
  const totalProducts = products.length;
  const monthlySales = Array.from({ length: 6 }, (_, index) => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() - (5 - index));

  const month = date.toLocaleString("en-IN", {
    month: "short",
  });

  const revenue = orders.reduce((total, order) => {
    const orderDate = new Date(order.date);

    if (
      orderDate.getMonth() === date.getMonth() &&
      orderDate.getFullYear() === date.getFullYear() &&
      order.status !== "Cancelled"
    ) {
      return total + Number(order.total || 0);
    }

    return total;
  }, 0);

  return { month, revenue };
});

const bestSellingProducts = Object.values(
  orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((acc, order) => {
      (order.items || []).forEach((item) => {
        const id = item.id;

        if (!acc[id]) {
          acc[id] = {
            id,
            name: item.name,
            image: item.image,
            quantity: 0,
            revenue: 0,
          };
        }

        acc[id].quantity += Number(item.quantity || 0);
        acc[id].revenue +=
          Number(item.price || 0) * Number(item.quantity || 0);
      });

      return acc;
    }, {})
)
  .sort((a, b) => b.quantity - a.quantity)
  .slice(0, 5);
  const now = new Date();

const currentMonthOrders = orders.filter((order) => {
  const orderDate = new Date(order.date);

  return (
    !isNaN(orderDate.getTime()) &&
    orderDate.getMonth() === now.getMonth() &&
    orderDate.getFullYear() === now.getFullYear() &&
    order.status !== "Cancelled"
  );
});

const previousMonth = new Date(
  now.getFullYear(),
  now.getMonth() - 1,
  1
);

const previousMonthOrders = orders.filter((order) => {
  const orderDate = new Date(order.date);

  return (
    !isNaN(orderDate.getTime()) &&
    orderDate.getMonth() === previousMonth.getMonth() &&
    orderDate.getFullYear() === previousMonth.getFullYear() &&
    order.status !== "Cancelled"
  );
});

const currentMonthRevenue = currentMonthOrders.reduce(
  (total, order) => total + Number(order.total || 0),
  0
);

const previousMonthRevenue = previousMonthOrders.reduce(
  (total, order) => total + Number(order.total || 0),
  0
);

const averageOrderValue =
  currentMonthOrders.length > 0
    ? currentMonthRevenue / currentMonthOrders.length
    : 0;

const revenueGrowth =
  previousMonthRevenue > 0
    ? ((currentMonthRevenue - previousMonthRevenue) /
        previousMonthRevenue) * 100
    : null;
  const lowStockProducts = products.filter(
  (product) => product.stock > 0 && product.stock <= 5
);

const outOfStockProducts = products.filter(
  (product) => (product.stock ?? 0) === 0
);

  const registeredUsers = JSON.parse(
    localStorage.getItem("shopease-users") || "[]"
  );

  const totalCustomers = registeredUsers.length;

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      change: "Revenue from orders",
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value: totalOrders,
      change: "Orders received",
      icon: ShoppingCart,
    },
    {
      title: "Total Products",
      value: totalProducts,
      change: "Products listed",
      icon: Package,
    },
    {
      title: "Total Customers",
      value: totalCustomers,
      change: "Registered customers",
      icon: UserRound,
    },
  ];

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <span>ShopEase</span>
          <small>ADMIN PANEL</small>
        </div>

        <div className="admin-menu-label">MAIN MENU</div>

        <nav className="admin-nav">

          <Link to="/admin" className="admin-nav-link active">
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
            <span className="admin-welcome">WELCOME BACK</span>
            <h1>Dashboard Overview</h1>
            <p>Here's what's happening with your store today.</p>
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

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="admin-stat-card" key={stat.title}>
                <div className="admin-stat-top">
                  <span>{stat.title}</span>
                  <div className="admin-stat-icon">
                    <Icon size={21} />
                  </div>
                </div>

                <h2>{stat.value}</h2>
                <p>{stat.change}</p>
              </div>
            );
          })}

        </section>

        <section className="admin-stats inventory-stats">

  <div className="admin-stat-card inventory-warning">
    <div className="admin-stat-top">
      <span>Low Stock Products</span>
      <div className="admin-stat-icon">
        <Package size={21} />
      </div>
    </div>

    <h2>{lowStockProducts.length}</h2>
    <p>Products with 1–5 items remaining</p>
  </div>

  <div className="admin-stat-card inventory-danger">
    <div className="admin-stat-top">
      <span>Out of Stock</span>
      <div className="admin-stat-icon">
        <ShoppingBag size={21} />
      </div>
    </div>

    <h2>{outOfStockProducts.length}</h2>
    <p>Products currently unavailable</p>
  </div>

</section>

{(lowStockProducts.length > 0 || outOfStockProducts.length > 0) && (
  <section className="admin-panel inventory-alert-panel">
    <div className="admin-panel-heading">
      <div>
        <h2>Inventory Alerts</h2>
        <p>Products that need your attention</p>
      </div>
      <Package size={22} />
    </div>

    <div className="inventory-alert-list">
      {[...outOfStockProducts, ...lowStockProducts].map((product) => (
        <div className="inventory-alert-item" key={product.id}>
          <div className="inventory-alert-product">
            <img src={product.image} alt={product.name} />
            <div>
              <strong>{product.name}</strong>
              <span>{product.category}</span>
            </div>
          </div>

          <span
            className={`inventory-status ${
              product.stock === 0 ? "status-out" : "status-low"
            }`}
          >
            {product.stock === 0
              ? "Out of Stock"
              : `${product.stock} left`}
          </span>
        </div>
      ))}
    </div>

    <Link to="/admin/products" className="inventory-manage-link">
      Manage Inventory <ArrowUpRight size={16} />
    </Link>
  </section>
)}

        <section className="admin-panel monthly-performance">

  <div className="admin-panel-heading">
    <div>
      <h2>Monthly Sales Performance</h2>
      <p>Your store's performance this month</p>
    </div>
    <TrendingUp size={22} />
  </div>

  <div className="monthly-performance-grid">

    <div className="performance-card">
      <span>Monthly Revenue</span>
      <h2>₹{currentMonthRevenue.toLocaleString("en-IN")}</h2>
      <p>
        {revenueGrowth === null
          ? "No previous month data"
          : `${revenueGrowth >= 0 ? "+" : ""}${revenueGrowth.toFixed(1)}% vs last month`}
      </p>
    </div>

    <div className="performance-card">
      <span>Monthly Orders</span>
      <h2>{currentMonthOrders.length}</h2>
      <p>Orders received this month</p>
    </div>

    <div className="performance-card">
      <span>Average Order Value</span>
      <h2>₹{Math.round(averageOrderValue).toLocaleString("en-IN")}</h2>
      <p>Average revenue per order</p>
    </div>

    <div className="performance-card">
      <span>Previous Month Revenue</span>
      <h2>₹{previousMonthRevenue.toLocaleString("en-IN")}</h2>
      <p>Revenue from last month</p>
    </div>

  </div>

</section>

        <section className="admin-overview">

          <div className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Sales Overview</h2>
                <p>Your store performance at a glance</p>
              </div>
              <TrendingUp size={22} />
            </div>

            
<div className="admin-sales-chart">
  <ResponsiveContainer width="100%" height={300}>
    <BarChart
      data={monthlySales}
      margin={{ top: 15, right: 10, left: 5, bottom: 5 }}
    >
      <CartesianGrid strokeDasharray="3 3" vertical={false} />

      <XAxis
        dataKey="month"
        axisLine={false}
        tickLine={false}
      />

      <YAxis
        axisLine={false}
        tickLine={false}
        tickFormatter={(value) => `₹${value}`}
      />

      <Tooltip
        formatter={(value) => [
          `₹${Number(value).toLocaleString("en-IN")}`,
          "Revenue",
        ]}
      />

      <Bar
        dataKey="revenue"
        fill="#244b3c"
        radius={[6, 6, 0, 0]}
        barSize={35}
      />
    </BarChart>
  </ResponsiveContainer>
</div>

          </div>

          <div className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Quick Actions</h2>
                <p>Manage your store</p>
              </div>
              <Settings size={21} />
            </div>

            <div className="admin-quick-actions">

              <Link to="/admin/products">
                <Package size={20} />
                <span>Manage Products</span>
                <ArrowUpRight size={17} />
              </Link>

              <Link to="/admin/orders">
                <ShoppingBag size={20} />
                <span>Manage Orders</span>
                <ArrowUpRight size={17} />
              </Link>

              <Link to="/admin/customers">
                <Users size={20} />
                <span>View Customers</span>
                <ArrowUpRight size={17} />
              </Link>

            </div>
          </div>

        </section>

        <section className="admin-panel best-selling-panel">

  <div className="admin-panel-heading">
    <div>
      <h2>Best-Selling Products</h2>
      <p>Your most popular products by units sold</p>
    </div>
    <TrendingUp size={22} />
  </div>

  {bestSellingProducts.length > 0 ? (
    <div className="best-selling-list">
      {bestSellingProducts.map((product, index) => (
        <div className="best-selling-item" key={product.id}>

          <span className="selling-rank">
            #{index + 1}
          </span>

          <img
            src={product.image}
            alt={product.name}
          />

          <div className="selling-product-info">
            <strong>{product.name}</strong>
            <span>{product.quantity} units sold</span>
          </div>

          <strong className="selling-revenue">
            ₹{product.revenue.toLocaleString("en-IN")}
          </strong>

        </div>
      ))}
    </div>
  ) : (
    <div className="best-selling-empty">
      <ShoppingBag size={35} />
      <p>No sales yet. Products will appear here after orders are placed.</p>
    </div>
  )}

</section>

        <section className="admin-panel recent-orders-panel">

  <div className="admin-panel-heading">
    <div>
      <h2>Recent Orders</h2>
      <p>Your latest customer orders</p>
    </div>
    <ShoppingBag size={22} />
  </div>

  {orders.length > 0 ? (
    <div className="recent-orders-list">
      {orders.slice(0, 5).map((order) => (
        <div className="recent-order-item" key={order.id}>

          <div className="recent-order-info">
            <strong>#{order.id}</strong>
            <span>
              {order.name || order.customerName || order.email || "Customer"}
            </span>
          </div>

          <span className="recent-order-items">
            {(order.items || []).length} items
          </span>

          <strong>
            ₹{Number(order.total || 0).toLocaleString("en-IN")}
          </strong>

          <span className="recent-order-status">
            {order.status || "Processing"}
          </span>

        </div>
      ))}
    </div>
  ) : (
    <p className="best-selling-empty">No orders received yet.</p>
  )}

  <Link to="/admin/orders" className="inventory-manage-link">
    View All Orders <ArrowUpRight size={16} />
  </Link>

</section>

        <div className="admin-footer">
          ShopEase Admin Dashboard · Store Management
        </div>

      </main>
    </div>
  );
}

export default Admin;
