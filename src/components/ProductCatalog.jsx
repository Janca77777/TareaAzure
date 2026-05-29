function ProductCatalog({ products, currency, onAddToCart }) {
  return (
    <div className="view-stack">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Catalogo</p>
          <h2>Productos tecnologicos</h2>
        </div>
        <span>{products.length} resultados</span>
      </div>

      <section className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-media">
              <img src={product.image} alt={product.name} />
              <span style={{ borderColor: product.accent }}>{product.category}</span>
            </div>
            <div className="product-body">
              <div>
                <h3>{product.name}</h3>
                <p>{currency.format(product.price)}</p>
              </div>
              <div className="stock-row">
                <span className={product.stock <= 5 ? 'stock-badge low' : 'stock-badge'}>
                  {product.stock > 0 ? `${product.stock} en stock` : 'Agotado'}
                </span>
                <small>{product.soldToday} vendidos hoy</small>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(product.id)}
                disabled={product.stock === 0}
              >
                Agregar
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default ProductCatalog;
