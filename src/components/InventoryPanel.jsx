function InventoryPanel({ products, currency }) {
  const totalValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0,
  );

  return (
    <div className="view-stack">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Inventario visual</p>
          <h2>Disponibilidad y alertas</h2>
        </div>
        <span>{currency.format(totalValue)} en stock</span>
      </div>

      <section className="inventory-table">
        {products.map((product) => {
          const low = product.stock <= 5;
          return (
            <article className={low ? 'inventory-row low-stock' : 'inventory-row'} key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <strong>{product.name}</strong>
                <small>{product.category}</small>
              </div>
              <span>{currency.format(product.price)}</span>
              <b>{product.stock}</b>
              <em>{low ? 'Stock bajo' : 'Disponible'}</em>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default InventoryPanel;
