const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'GT' },
  { id: 'catalog', label: 'Catalogo', icon: 'PR' },
  { id: 'register', label: 'Caja', icon: 'POS' },
  { id: 'inventory', label: 'Inventario', icon: 'ST' },
];

function Sidebar({ activeView, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand-mark">
        <span>G</span>
        <div>
          <strong>GuapiTech</strong>
          <small>Azure POS</small>
        </div>
      </div>

      <nav className="nav-list" aria-label="Navegacion principal">
        {navItems.map((item) => (
          <button
            className={activeView === item.id ? 'nav-item active' : 'nav-item'}
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span className="status-pill">Cloud ready</span>
        <small>Static Web Apps + Entra ID</small>
      </div>
    </aside>
  );
}

export default Sidebar;
