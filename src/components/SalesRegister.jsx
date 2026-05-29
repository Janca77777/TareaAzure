function SalesRegister({
  products,
  cartItems,
  cartTotal,
  currency,
  lastSale,
  onAddToCart,
  onCheckout,
}) {
  return (
    <div className="register-layout">
      <section className="quick-products">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Caja registradora</p>
            <h2>Venta rapida</h2>
          </div>
          <span>{products.length} productos</span>
        </div>
        <div className="quick-grid">
          {products.map((product) => (
            <button
              className="quick-tile"
              key={product.id}
              type="button"
              onClick={() => onAddToCart(product.id)}
              disabled={product.stock === 0}
            >
              <img src={product.image} alt="" />
              <span>{product.name}</span>
              <strong>{currency.format(product.price)}</strong>
            </button>
          ))}
        </div>
      </section>

      <aside className="register-summary">
        <p className="eyebrow">Operacion</p>
        <h2>{currency.format(cartTotal)}</h2>
        <span>{cartItems.reduce((total, item) => total + item.quantity, 0)} unidades</span>
        <button type="button" onClick={onCheckout} disabled={!cartItems.length}>
          Confirmar venta mock
        </button>

        {lastSale && (
          <div className="receipt-preview">
            <small>Ultima venta</small>
            <strong>{lastSale.id}</strong>
            <span>{lastSale.date}</span>
            <b>{currency.format(lastSale.total)}</b>
          </div>
        )}
      </aside>
    </div>
  );
}

export default SalesRegister;
