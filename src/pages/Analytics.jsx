import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  ArrowUpRight,
  IndianRupee,
  TrendingUp,
  UserRound,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function Analytics({ orders = [], products = [] }) {
  const validOrders = orders.filter(
    (order) => order.status !== "Cancelled"
  );

  const totalRevenue = validOrders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const totalOrders = validOrders.length;

  const averageOrderValue =
    totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const totalUnitsSold = validOrders.reduce(
    (total, order) =>
      total +
      (order.items || []).reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      ),
    0
  );

  const monthlySales = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const revenue = validOrders.reduce((total, order) => {
      const orderDate = new Date(order.date);

      if (
        !isNaN(orderDate.getTime()) &&
        orderDate.getMonth() === date.getMonth() &&
        orderDate.getFullYear() === date.getFullYear()
      ) {
        return total + Number(order.total || 0);
      }

      return total;
    }, 0);

    return {
      month: date.toLocaleString("en-IN", {
        month: "short",
      }),
      revenue,
    };
  });

  const bestSellingProducts = Object.values(
    validOrders.reduce((acc, order) => {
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
          Number(item.price || 0) *
          Number(item.quantity || 0);
      });

      return acc;
    }, {})
  )
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  const registeredUsers = JSON.parse(
    localStorage.getItem("shopease-users") || "[]"
  );

  // NEW CUSTOMERS THIS MONTH
const now = new Date();

const newCustomersThisMonth = registeredUsers.filter((user) => {
  const date = new Date(user.createdAt);

  return (
    !isNaN(date.getTime()) &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  );
}).length;


// CUSTOMER PURCHASE ANALYSIS

const customerSpending = Object.values(
  validOrders.reduce((acc, order) => {
    const email = (
      order.customer?.email ||
      order.email ||
      ""
    ).toLowerCase();

    if (!email) return acc;

    if (!acc[email]) {
      acc[email] = {
        email,
        name:
          order.customer?.name ||
          order.name ||
          order.customerName ||
          "Customer",
        orders: 0,
        spending: 0,
      };
    }

    acc[email].orders += 1;
    acc[email].spending += Number(order.total || 0);

    return acc;
  }, {})
);


// REPEAT CUSTOMERS

const repeatCustomers = customerSpending.filter(
  (customer) => customer.orders > 1
).length;

// CUSTOMER RETENTION ANALYSIS

const oneTimeCustomers = customerSpending.filter(
  (customer) => customer.orders === 1
).length;

const totalPurchasingCustomers = customerSpending.length;

const retentionRate =
  totalPurchasingCustomers > 0
    ? (repeatCustomers / totalPurchasingCustomers) * 100
    : 0;


// TOP SPENDING CUSTOMERS

const topCustomers = [...customerSpending]
  .sort((a, b) => b.spending - a.spending)
  .slice(0, 5);

  // REVENUE BY PRODUCT CATEGORY

const categoryRevenue = Object.values(
  validOrders.reduce((acc, order) => {
    (order.items || []).forEach((item) => {
      const product = products.find(
        (p) => p.id === item.id
      );

      const category =
        item.category || product?.category || "Other";

      if (!acc[category]) {
        acc[category] = {
          category,
          revenue: 0,
          unitsSold: 0,
        };
      }

      acc[category].revenue +=
        Number(item.price || 0) * Number(item.quantity || 0);

      acc[category].unitsSold += Number(item.quantity || 0);
    });

    return acc;
  }, {})
);

const bestCategory = [...categoryRevenue].sort(
  (a, b) => b.revenue - a.revenue
)[0];

const totalCategoryRevenue = categoryRevenue.reduce(
  (total, item) => total + item.revenue,
  0
);

const categoryRevenueShare = categoryRevenue.map((item) => ({
  ...item,
  percentage:
    totalCategoryRevenue > 0
      ? (item.revenue / totalCategoryRevenue) * 100
      : 0,
}));

// SALES FORECASTING

const recentMonthlySales = monthlySales.slice(-3);

const averageMonthlyRevenue =
  recentMonthlySales.length > 0
    ? recentMonthlySales.reduce(
        (total, month) => total + month.revenue,
        0
      ) / recentMonthlySales.length
    : 0;

const projectedRevenue = averageMonthlyRevenue;

// INVENTORY ANALYTICS

const totalInventoryUnits = products.reduce(
  (total, product) => total + Number(product.stock || 0),
  0
);

const totalInventoryValue = products.reduce(
  (total, product) =>
    total +
    Number(product.stock || 0) * Number(product.price || 0),
  0
);

const lowStockProducts = products.filter(
  (product) => product.stock > 0 && product.stock <= 5
);

const outOfStockProducts = products.filter(
  (product) => Number(product.stock ?? 0) === 0
);

const inventoryProductsToRestock = products.filter(
  (product) => Number(product.stock ?? 0) <= 5
);

const lowStockPercentage =
  products.length > 0
    ? (inventoryProductsToRestock.length / products.length) * 100
    : 0;

  // MONTHLY CUSTOMER GROWTH

const monthlyCustomerGrowth = Array.from(
  { length: 6 },
  (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - (5 - index),
      1
    );

    const month = date.toLocaleString("en-IN", {
      month: "short",
    });

    const customers = registeredUsers.filter((user) => {
      const createdDate = new Date(user.createdAt);

      return (
        !isNaN(createdDate.getTime()) &&
        createdDate.getMonth() === date.getMonth() &&
        createdDate.getFullYear() === date.getFullYear()
      );
    }).length;

    return { month, customers };
  }
);

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      description: "Revenue excluding cancelled orders",
      icon: IndianRupee,
    },
    {
      title: "Total Orders",
      value: totalOrders,
      description: "Successful orders received",
      icon: ShoppingBag,
    },
    {
      title: "Average Order Value",
      value: `₹${Math.round(averageOrderValue).toLocaleString("en-IN")}`,
      description: "Average revenue per order",
      icon: TrendingUp,
    },
    {
      title: "Units Sold",
      value: totalUnitsSold,
      description: "Total products sold",
      icon: Package,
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

          <Link to="/admin/customers" className="admin-nav-link">
            <Users size={19} />
            Customers
          </Link>

          <Link to="/admin/analytics" className="admin-nav-link active">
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
            <span className="admin-welcome">STORE INSIGHTS</span>
            <h1>Sales Analytics</h1>
            <p>Understand your store's sales and performance.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Store Manager</span>
            </div>
          </div>
        </header>

        {/* ANALYTICS STATISTICS */}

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
                <p>{stat.description}</p>
              </div>
            );
          })}

        </section>

        {/* MONTHLY SALES CHART */}

        <section className="admin-panel analytics-chart-panel">

          <div className="admin-panel-heading">
            <div>
              <h2>Monthly Revenue Trends</h2>
              <p>Revenue performance over the last six months</p>
            </div>

            <TrendingUp size={22} />
          </div>

          <div className="analytics-chart">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlySales}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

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
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </section>

        <div className="category-share-list">
  <h3>Category Revenue Contribution</h3>

  {categoryRevenueShare.map((item) => (
    <div className="category-share-item" key={item.category}>
      <div className="category-share-info">
        <span>{item.category}</span>
        <strong>{item.percentage.toFixed(1)}%</strong>
      </div>

      <div className="category-share-track">
        <div
          className="category-share-fill"
          style={{ width: `${item.percentage}%` }}
        />
      </div>
    </div>
  ))}
</div>

        {/* PRODUCT PERFORMANCE */}

        <section className="admin-panel analytics-products-panel">

          <div className="admin-panel-heading">
            <div>
              <h2>Top Performing Products</h2>
              <p>Products ranked by units sold</p>
            </div>

            <Package size={22} />
          </div>

          {bestSellingProducts.length > 0 ? (
            <div className="best-selling-list">

              {bestSellingProducts.map((product, index) => (
                <div
                  className="best-selling-item"
                  key={product.id}
                >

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
              <p>No sales data available yet.</p>
            </div>
          )}

        </section>

        {/* ORDER PERFORMANCE */}

        <section className="admin-panel analytics-orders-panel">

          <div className="admin-panel-heading">
            <div>
              <h2>Order Performance</h2>
              <p>Overview of your order activity</p>
            </div>

            <ShoppingBag size={22} />
          </div>

          <div className="analytics-order-grid">

            <div>
              <span>Total Orders</span>
              <h2>{orders.length}</h2>
            </div>

            <div>
              <span>Processing</span>
              <h2>
                {orders.filter(
                  (order) => (order.status || "Processing") === "Processing"
                ).length}
              </h2>
            </div>

            <div>
              <span>Delivered</span>
              <h2>
                {orders.filter(
                  (order) => order.status === "Delivered"
                ).length}
              </h2>
            </div>

            <div>
              <span>Registered Customers</span>
              <h2>{registeredUsers.length}</h2>
            </div>

          </div>

        </section>

                {/* REVENUE BY CATEGORY */}

<section className="admin-panel category-revenue-panel">

  <div className="admin-panel-heading">
    <div>
      <h2>Revenue by Category</h2>
      <p>See which product categories generate the most revenue</p>
    </div>
    <IndianRupee size={22} />
  </div>

  <div className="analytics-chart">
    {categoryRevenue.length > 0 ? (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={categoryRevenue}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip
            formatter={(value) =>
              `₹${Number(value).toLocaleString("en-IN")}`
            }
          />
          <Bar
            dataKey="revenue"
            name="Revenue"
            fill="#244b3c"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    ) : (
      <p>No category revenue data available yet.</p>
    )}
  </div>

  {bestCategory && (
    <div className="best-category-highlight">
      <span>Best Performing Category</span>
      <h3>{bestCategory.category}</h3>
      <p>
        ₹{bestCategory.revenue.toLocaleString("en-IN")} revenue
      </p>
    </div>
  )}

</section>

{/* SALES FORECASTING */}

<section className="admin-panel sales-forecast-panel">
  <div className="admin-panel-heading">
    <div>
      <h2>Sales Forecasting</h2>
      <p>Estimated revenue for the upcoming month</p>
    </div>
    <TrendingUp size={22} />
  </div>

  <div className="forecast-grid">
    <div className="forecast-card">
      <span>Average Monthly Revenue</span>
      <h2>
        ₹{averageMonthlyRevenue.toLocaleString("en-IN", {
          maximumFractionDigits: 0,
        })}
      </h2>
      <p>Based on the last 3 months</p>
    </div>

    <div className="forecast-card featured-forecast">
      <span>Projected Next Month Revenue</span>
      <h2>
        ₹{projectedRevenue.toLocaleString("en-IN", {
          maximumFractionDigits: 0,
        })}
      </h2>
      <p>Estimated using historical monthly averages</p>
    </div>
  </div>
</section>

{/* INVENTORY ANALYTICS */}

<section className="admin-panel inventory-analytics-panel">
  <div className="admin-panel-heading">
    <div>
      <h2>Inventory Analytics</h2>
      <p>Monitor stock levels and inventory value</p>
    </div>
    <Package size={22} />
  </div>

  <div className="inventory-analytics-grid">
    <div className="inventory-analytics-card">
      <span>Total Inventory Units</span>
      <h2>{totalInventoryUnits}</h2>
      <p>Units currently available</p>
    </div>

    <div className="inventory-analytics-card">
      <span>Total Inventory Value</span>
      <h2>
        ₹{totalInventoryValue.toLocaleString("en-IN")}
      </h2>
      <p>Based on current product prices</p>
    </div>

    <div className="inventory-analytics-card">
      <span>Low Stock Products</span>
      <h2>{lowStockProducts.length}</h2>
      <p>Products with 1–5 units remaining</p>
    </div>

    <div className="inventory-analytics-card">
      <span>Out of Stock</span>
      <h2>{outOfStockProducts.length}</h2>
      <p>Products currently unavailable</p>
    </div>
  </div>

  <div className="inventory-restock-alert">
    <strong>Restocking Alert</strong>
    <span>
      {inventoryProductsToRestock.length} products need stock attention
    </span>
    <p>{lowStockPercentage.toFixed(1)}% of your product catalogue needs attention.</p>
  </div>
</section>

                {/* CUSTOMER RETENTION */}

<section className="admin-panel customer-retention-panel">

  <div className="admin-panel-heading">
    <div>
      <h2>Customer Retention</h2>
      <p>Understand how often customers return to shop</p>
    </div>
    <Users size={22} />
  </div>

  <div className="retention-grid">

    <div className="retention-card">
      <span>One-Time Customers</span>
      <h2>{oneTimeCustomers}</h2>
      <p>Customers with one order</p>
    </div>

    <div className="retention-card">
      <span>Repeat Customers</span>
      <h2>{repeatCustomers}</h2>
      <p>Customers with multiple orders</p>
    </div>

    <div className="retention-card">
      <span>Customer Retention Rate</span>
      <h2>{retentionRate.toFixed(1)}%</h2>
      <p>Percentage of returning customers</p>
    </div>

  </div>

</section>

        {/* CUSTOMER GROWTH CHART */}

<section className="admin-panel customer-growth-panel">
  <div className="admin-panel-heading">
    <div>
      <h2>Customer Growth</h2>
      <p>New customer registrations over the last 6 months</p>
    </div>

    <TrendingUp size={22} />
  </div>

  <div className="analytics-chart">
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={monthlyCustomerGrowth}>
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
        />

        <XAxis dataKey="month" />
        <YAxis allowDecimals={false} />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="customers"
          name="New Customers"
          stroke="#244b3c"
          strokeWidth={3}
          dot={{ r: 5 }}
          activeDot={{ r: 7 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
</section>



        {/* CUSTOMER INSIGHTS */}

<section className="admin-panel customer-insights-panel">

  <div className="admin-panel-heading">
    <div>
      <h2>Customer Insights</h2>
      <p>Understand your customer activity and spending</p>
    </div>
    <Users size={22} />
  </div>

  <div className="customer-insights-grid">

    <div className="customer-insight-card">
      <span>New Customers This Month</span>
      <h2>{newCustomersThisMonth}</h2>
      <p>Recently registered customers</p>
    </div>

    <div className="customer-insight-card">
      <span>Repeat Customers</span>
      <h2>{repeatCustomers}</h2>
      <p>Customers with multiple orders</p>
    </div>

    <div className="customer-insight-card">
      <span>Total Purchasing Customers</span>
      <h2>{customerSpending.length}</h2>
      <p>Customers who have placed orders</p>
    </div>

  </div>

  <div className="top-customers-heading">
    <h3>Top Spending Customers</h3>
  </div>

  {topCustomers.length > 0 ? (
    <div className="top-customers-list">

      {topCustomers.map((customer, index) => (
        <div className="top-customer-item" key={customer.email}>

          <span className="selling-rank">
            #{index + 1}
          </span>

          <div className="top-customer-info">
            <strong>{customer.name}</strong>
            <span>{customer.email}</span>
          </div>

          <div className="top-customer-spending">
            <strong>
              ₹{customer.spending.toLocaleString("en-IN")}
            </strong>
            <span>{customer.orders} orders</span>
          </div>

        </div>
      ))}

    </div>
  ) : (
    <div className="best-selling-empty">
      <Users size={35} />
      <p>No customer purchase data available yet.</p>
    </div>
  )}

</section>

        <div className="admin-footer">
          ShopEase Analytics · Store Performance
        </div>

      </main>

    </div>
  );
}

export default Analytics;