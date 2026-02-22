import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';

// ─── Dummy Data ──────────────────────────────────────────────────────────────
const orders = [
  { id: '#ORD-1001', customer: 'Alice Johnson',   date: '2026-02-18', total: '$124.98', status: 'Delivered' },
  { id: '#ORD-1002', customer: 'Bob Smith',        date: '2026-02-17', total: '$89.99',  status: 'Processing' },
  { id: '#ORD-1003', customer: 'Carol White',      date: '2026-02-16', total: '$214.47', status: 'Shipped' },
  { id: '#ORD-1004', customer: 'David Brown',      date: '2026-02-15', total: '$49.99',  status: 'Pending' },
  { id: '#ORD-1005', customer: 'Eva Green',        date: '2026-02-14', total: '$339.97', status: 'Delivered' },
  { id: '#ORD-1006', customer: 'Frank Lee',        date: '2026-02-13', total: '$64.99',  status: 'Cancelled' },
];

const statusBadge = (status) => {
  const map = {
    Delivered: 'success',
    Processing: 'primary',
    Shipped: 'info',
    Pending: 'warning',
    Cancelled: 'danger',
  };
  return <span className={`badge bg-${map[status] || 'secondary'}`}>{status}</span>;
};

const navItems = [
  { icon: 'bi-speedometer2', label: 'Dashboard',  key: 'dashboard' },
  { icon: 'bi-box-seam',     label: 'Products',   key: 'products' },
  { icon: 'bi-receipt',      label: 'Orders',     key: 'orders' },
  { icon: 'bi-people',       label: 'Customers',  key: 'customers' },
  { icon: 'bi-bar-chart',    label: 'Analytics',  key: 'analytics' },
  { icon: 'bi-gear',         label: 'Settings',   key: 'settings' },
];

const customers = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', orders: 5, spent: '$612.45', joined: '2025-01-12' },
  { id: 2, name: 'Bob Smith',     email: 'bob@example.com',   orders: 2, spent: '$154.98', joined: '2025-03-05' },
  { id: 3, name: 'Carol White',   email: 'carol@example.com', orders: 8, spent: '$890.12', joined: '2024-11-20' },
  { id: 4, name: 'David Brown',   email: 'david@example.com', orders: 1, spent: '$49.99',  joined: '2026-01-30' },
  { id: 5, name: 'Eva Green',     email: 'eva@example.com',   orders: 4, spent: '$481.93', joined: '2025-07-08' },
];

// ─── Sub-components ────────────────────────────────────────────────────────────

const DashboardHome = () => {
  const stats = [
    { label: 'Total Revenue',  value: '$28,419',  icon: 'bi-currency-dollar', color: 'blue',   change: '+12.5%' },
    { label: 'Total Orders',   value: '1,284',    icon: 'bi-receipt',         color: 'green',  change: '+8.2%'  },
    { label: 'Products',       value: products.length, icon: 'bi-box-seam',   color: 'orange', change: '+3'     },
    { label: 'Customers',      value: '892',      icon: 'bi-people',          color: 'purple', change: '+24'    },
  ];

  return (
    <>
      <h4 className="fw-bold mb-4">Dashboard Overview</h4>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div key={s.label} className="col-6 col-xl-3">
            <div className={`stat-card ${s.color}`}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <p className="mb-1 opacity-80" style={{ fontSize: '0.85rem' }}>{s.label}</p>
                  <h3 className="mb-0">{s.value}</h3>
                  <small className="opacity-80">{s.change} this month</small>
                </div>
                <i className={`bi ${s.icon} fs-2 opacity-70`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Recent Orders */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center pt-3">
              <h6 className="fw-bold mb-0">Recent Orders</h6>
              <span className="badge" style={{ background: '#f97316' }}>Live</span>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0 align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id}>
                        <td className="fw-semibold" style={{ color: '#f97316' }}>{o.id}</td>
                        <td>{o.customer}</td>
                        <td><small className="text-muted">{o.date}</small></td>
                        <td className="fw-semibold">{o.total}</td>
                        <td>{statusBadge(o.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-3 h-100">
            <div className="card-header bg-white border-0 pt-3">
              <h6 className="fw-bold mb-0">Top Products</h6>
            </div>
            <div className="card-body">
              {products.slice(0, 5).map((p, i) => (
                <div key={p.id} className="d-flex align-items-center gap-3 mb-3">
                  <span
                    className="fw-bold rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: 32, height: 32, minWidth: 32,
                      background: i === 0 ? '#f97316' : '#f1f5f9',
                      color: i === 0 ? 'white' : '#374151',
                      fontSize: '0.8rem',
                    }}
                  >
                    {i + 1}
                  </span>
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 8 }}
                  />
                  <div className="flex-grow-1 overflow-hidden">
                    <p className="mb-0 fw-semibold text-truncate" style={{ fontSize: '0.85rem' }}>{p.name}</p>
                    <small className="text-muted">${p.price}</small>
                  </div>
                  <span className="badge bg-light text-dark">{p.reviews} sold</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AdminProducts = () => {
  const [search, setSearch] = useState('');
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h4 className="fw-bold mb-0">Product Management</h4>
        <button className="btn btn-orange btn-sm">
          <i className="bi bi-plus-lg me-1"></i>Add Product
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-header bg-white border-0 pt-3">
          <input
            className="form-control"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <img
                        src={p.image}
                        alt={p.name}
                        style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8 }}
                      />
                    </td>
                    <td>
                      <span className="fw-semibold" style={{ fontSize: '0.9rem' }}>{p.name}</span>
                    </td>
                    <td><span className="badge bg-light text-dark">{p.category}</span></td>
                    <td className="fw-bold" style={{ color: '#f97316' }}>${p.price}</td>
                    <td>
                      <span className={`badge ${p.stock > 20 ? 'bg-success' : p.stock > 0 ? 'bg-warning text-dark' : 'bg-danger'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td>
                      <i className="bi bi-star-fill text-warning me-1" style={{ fontSize: '0.8rem' }}></i>
                      {p.rating}
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1"><i className="bi bi-pencil"></i></button>
                      <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

const AdminOrders = () => (
  <>
    <h4 className="fw-bold mb-4">Order Management</h4>
    <div className="card border-0 shadow-sm rounded-3">
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="fw-semibold" style={{ color: '#f97316' }}>{o.id}</td>
                  <td>{o.customer}</td>
                  <td><small className="text-muted">{o.date}</small></td>
                  <td className="fw-semibold">{o.total}</td>
                  <td>{statusBadge(o.status)}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-1"><i className="bi bi-eye"></i></button>
                    <button className="btn btn-sm btn-outline-primary"><i className="bi bi-pencil"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
);

const AdminCustomers = () => (
  <>
    <h4 className="fw-bold mb-4">Customer Management</h4>
    <div className="card border-0 shadow-sm rounded-3">
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                        style={{ width: 36, height: 36, minWidth: 36, background: '#1e3a5f', fontSize: '0.8rem' }}
                      >
                        {c.name.charAt(0)}
                      </div>
                      {c.name}
                    </div>
                  </td>
                  <td className="text-muted">{c.email}</td>
                  <td><span className="badge bg-primary">{c.orders}</span></td>
                  <td className="fw-semibold" style={{ color: '#f97316' }}>{c.spent}</td>
                  <td><small className="text-muted">{c.joined}</small></td>
                  <td>
                    <button className="btn btn-sm btn-outline-secondary me-1"><i className="bi bi-eye"></i></button>
                    <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </>
);

const AdminAnalytics = () => {
  const months = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
  const values = [4200, 5800, 6100, 9400, 7200, 8419];
  const max = Math.max(...values);

  return (
    <>
      <h4 className="fw-bold mb-4">Analytics</h4>
      <div className="row g-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-header bg-white border-0 pt-3">
              <h6 className="fw-bold">Monthly Revenue (Last 6 Months)</h6>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-end gap-3 justify-content-around" style={{ height: 200 }}>
                {months.map((m, i) => (
                  <div key={m} className="d-flex flex-column align-items-center gap-1 flex-grow-1">
                    <small className="text-muted fw-semibold">${(values[i] / 1000).toFixed(1)}k</small>
                    <div
                      style={{
                        height: `${(values[i] / max) * 150}px`,
                        width: '100%',
                        background: i === months.length - 1
                          ? 'linear-gradient(180deg, #f97316, #ea580c)'
                          : 'linear-gradient(180deg, #3b82f6, #1d4ed8)',
                        borderRadius: '6px 6px 0 0',
                        transition: 'height 0.3s',
                      }}
                    ></div>
                    <small className="text-muted">{m}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-header bg-white border-0 pt-3">
              <h6 className="fw-bold">Sales by Category</h6>
            </div>
            <div className="card-body">
              {[
                { cat: 'Electronics',    pct: 45, color: '#3b82f6' },
                { cat: 'Fashion',        pct: 25, color: '#f97316' },
                { cat: 'Sports',         pct: 18, color: '#22c55e' },
                { cat: 'Home & Kitchen', pct: 12, color: '#a855f7' },
              ].map((item) => (
                <div key={item.cat} className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <small className="fw-semibold">{item.cat}</small>
                    <small className="text-muted">{item.pct}%</small>
                  </div>
                  <div className="progress" style={{ height: 8, borderRadius: 4 }}>
                    <div
                      className="progress-bar"
                      style={{ width: `${item.pct}%`, background: item.color, borderRadius: 4 }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-3">
            <div className="card-header bg-white border-0 pt-3">
              <h6 className="fw-bold">Key Metrics</h6>
            </div>
            <div className="card-body">
              {[
                { label: 'Avg. Order Value',    value: '$84.62',  icon: 'bi-graph-up',    color: '#3b82f6' },
                { label: 'Conversion Rate',     value: '3.24%',   icon: 'bi-arrow-repeat', color: '#22c55e' },
                { label: 'Return Rate',         value: '1.8%',    icon: 'bi-arrow-left-right', color: '#f59e0b' },
                { label: 'Customer Satisfaction', value: '4.6/5', icon: 'bi-star-fill',    color: '#f97316' },
              ].map((m) => (
                <div key={m.label} className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{ width: 44, height: 44, minWidth: 44, background: `${m.color}20` }}
                  >
                    <i className={`bi ${m.icon}`} style={{ color: m.color, fontSize: '1.1rem' }}></i>
                  </div>
                  <div>
                    <p className="mb-0 text-muted" style={{ fontSize: '0.8rem' }}>{m.label}</p>
                    <span className="fw-bold">{m.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AdminSettings = () => (
  <>
    <h4 className="fw-bold mb-4">Settings</h4>
    <div className="card border-0 shadow-sm rounded-3 p-4 mb-4">
      <h6 className="fw-bold mb-3">Store Information</h6>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Store Name</label>
          <input className="form-control" defaultValue="ShopZone" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Currency</label>
          <select className="form-select"><option>USD ($)</option><option>PKR (₨)</option></select>
        </div>
        <div className="col-md-6">
          <label className="form-label">Support Email</label>
          <input className="form-control" type="email" defaultValue="support@shopzone.com" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Phone</label>
          <input className="form-control" defaultValue="+1 800 123 4567" />
        </div>
      </div>
      <button className="btn btn-orange mt-3">Save Changes</button>
    </div>

    <div className="card border-0 shadow-sm rounded-3 p-4">
      <h6 className="fw-bold mb-3">Notifications</h6>
      {['Email me on new orders', 'Email me on low stock alerts', 'Weekly analytics summary'].map((label) => (
        <div key={label} className="form-check form-switch mb-2">
          <input className="form-check-input" type="checkbox" defaultChecked style={{ accentColor: '#f97316' }} />
          <label className="form-check-label">{label}</label>
        </div>
      ))}
    </div>
  </>
);

// ─── Main Admin Dashboard ─────────────────────────────────────────────────────

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <DashboardHome />;
      case 'products':  return <AdminProducts />;
      case 'orders':    return <AdminOrders />;
      case 'customers': return <AdminCustomers />;
      case 'analytics': return <AdminAnalytics />;
      case 'settings':  return <AdminSettings />;
      default:          return <DashboardHome />;
    }
  };

  const handleNav = (key) => {
    setActiveSection(key);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="admin-wrapper">
      {/* Mobile Overlay */}
      {mobileSidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ background: 'rgba(0,0,0,0.5)', zIndex: 998 }}
          onClick={() => setMobileSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileSidebarOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-brand">
          {sidebarCollapsed ? 'SZ' : '🛒 ShopZone'}
        </div>

        <div className="py-3">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`nav-link w-100 border-0 text-start ${activeSection === item.key ? 'active' : ''}`}
              style={{ background: 'none' }}
              onClick={() => handleNav(item.key)}
            >
              <i className={`bi ${item.icon}`}></i>
              {!sidebarCollapsed && <span>{item.label}</span>}
            </button>
          ))}
        </div>

        <div className="mt-auto pb-3 px-2">
          <Link
            to="/"
            className="nav-link"
            style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}
          >
            <i className="bi bi-arrow-left-circle"></i>
            {!sidebarCollapsed && <span>Back to Store</span>}
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="admin-content">
        {/* Top Bar */}
        <div className="admin-topbar">
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-sm btn-outline-secondary d-none d-lg-inline-flex"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              <i className="bi bi-layout-sidebar"></i>
            </button>
            <button
              className="btn btn-sm btn-outline-secondary d-lg-none"
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            >
              <i className="bi bi-list fs-5"></i>
            </button>
            <span className="fw-semibold text-muted" style={{ textTransform: 'capitalize' }}>
              {activeSection}
            </span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-sm btn-outline-secondary position-relative">
              <i className="bi bi-bell"></i>
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                style={{ background: '#f97316', fontSize: '0.65rem' }}
              >
                3
              </span>
            </button>
            <div className="d-flex align-items-center gap-2">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                style={{ width: 36, height: 36, background: '#f97316', fontSize: '0.85rem' }}
              >
                A
              </div>
              <span className="d-none d-sm-inline fw-semibold">Admin</span>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="p-4">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
