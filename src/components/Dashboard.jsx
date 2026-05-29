import { azureServiceMap } from '../services/azureConfig.js';

function Dashboard({ products, cartTotal, currency, onOpenRegister }) {
  const dailySales = products.reduce(
    (total, product) => total + product.price * product.soldToday,
    0,
  );
  const unitsSold = products.reduce((total, product) => total + product.soldToday, 0);
  const lowStock = products.filter((product) => product.stock <= 5);
  const topProducts = [...products]
    .sort((a, b) => b.soldToday - a.soldToday)
    .slice(0, 4);

  return (
    <div className="view-stack">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Tienda gamer y tecnologia</p>
          <h2>Ventas rapidas, inventario claro y checkout listo para Azure.</h2>
        </div>
        <button type="button" onClick={onOpenRegister}>
          Abrir caja
        </button>
      </section>

      <section className="metric-grid" aria-label="Resumen rapido">
        <article className="metric-card">
          <span>Ventas del dia</span>
          <strong>{currency.format(dailySales)}</strong>
          <small>{unitsSold} unidades mock vendidas</small>
        </article>
        <article className="metric-card">
          <span>Ticket en carrito</span>
          <strong>{currency.format(cartTotal)}</strong>
          <small>Total automatico activo</small>
        </article>
        <article className="metric-card warning">
          <span>Stock bajo</span>
          <strong>{lowStock.length}</strong>
          <small>Productos necesitan revision</small>
        </article>
      </section>

      <section className="split-section">
        <div className="surface-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Ranking</p>
              <h2>Productos mas vendidos</h2>
            </div>
          </div>
          <div className="top-list">
            {topProducts.map((product, index) => (
              <article key={product.id}>
                <span>{index + 1}</span>
                <img src={product.image} alt="" />
                <div>
                  <strong>{product.name}</strong>
                  <small>{product.category}</small>
                </div>
                <b>{product.soldToday}</b>
              </article>
            ))}
          </div>
        </div>

        <div className="surface-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Azure</p>
              <h2>Integraciones preparadas</h2>
            </div>
          </div>
          <div className="service-list">
            {azureServiceMap.map((service) => (
              <article key={service.name}>
                <div>
                  <strong>{service.name}</strong>
                  <small>{service.detail}</small>
                </div>
                <span>{service.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
