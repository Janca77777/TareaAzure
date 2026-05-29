import { useMemo, useState } from 'react';
import Dashboard from './components/Dashboard.jsx';
import ProductCatalog from './components/ProductCatalog.jsx';
import SalesRegister from './components/SalesRegister.jsx';
import InventoryPanel from './components/InventoryPanel.jsx';
import Sidebar from './components/Sidebar.jsx';
import { mockProducts } from './data/products.js';
import { azureRuntime } from './services/azureConfig.js';

const currency = new Intl.NumberFormat('es-CR', {
  style: 'currency',
  currency: 'CRC',
  maximumFractionDigits: 0,
});

function App() {
  const [products, setProducts] = useState(mockProducts);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeView, setActiveView] = useState('dashboard');
  const [lastSale, setLastSale] = useState(null);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      `${product.name} ${product.category}`.toLowerCase().includes(query),
    );
  }, [products, searchTerm]);

  const cartItems = useMemo(
    () =>
      cart.map((item) => ({
        ...item,
        product: products.find((product) => product.id === item.productId),
      })),
    [cart, products],
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  const addToCart = (productId) => {
    const product = products.find((item) => item.id === productId);

    if (!product || product.stock <= 0) {
      return;
    }

    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.productId === productId);

      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          return currentCart;
        }

        return currentCart.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentCart, { productId, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, nextQuantity) => {
    const product = products.find((item) => item.id === productId);
    const quantity = Math.max(0, Math.min(Number(nextQuantity), product.stock));

    setCart((currentCart) => {
      if (quantity === 0) {
        return currentCart.filter((item) => item.productId !== productId);
      }

      return currentCart.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      );
    });
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.productId !== productId));
  };

  const checkout = () => {
    if (!cartItems.length) {
      return;
    }

    const sale = {
      id: `GT-${Date.now()}`,
      items: cartItems,
      total: cartTotal,
      date: new Date().toLocaleString('es-CR'),
    };

    setProducts((currentProducts) =>
      currentProducts.map((product) => {
        const soldItem = cart.find((item) => item.productId === product.id);

        if (!soldItem) {
          return product;
        }

        return { ...product, stock: product.stock - soldItem.quantity };
      }),
    );

    setCart([]);
    setLastSale(sale);
    setActiveView('register');
  };

  return (
    <main className="app-shell">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">POS cloud-ready para tecnologia gamer</p>
            <h1>GuapiTech</h1>
          </div>
          <div className="azure-status" aria-label="Estado de Azure">
            <span className="pulse-dot" />
            <div>
              <strong>Azure preparado</strong>
              <small>{azureRuntime.mode}</small>
            </div>
          </div>
        </header>

        <div className="search-strip">
          <label htmlFor="product-search">Buscar producto</label>
          <input
            id="product-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Mouse, SSD, categoria, audifonos..."
          />
        </div>

        <div className="content-grid">
          <section className="primary-panel">
            {activeView === 'dashboard' && (
              <Dashboard
                products={products}
                cartTotal={cartTotal}
                currency={currency}
                onOpenRegister={() => setActiveView('register')}
              />
            )}

            {activeView === 'catalog' && (
              <ProductCatalog
                products={filteredProducts}
                currency={currency}
                onAddToCart={addToCart}
              />
            )}

            {activeView === 'register' && (
              <SalesRegister
                products={filteredProducts}
                cartItems={cartItems}
                cartTotal={cartTotal}
                currency={currency}
                lastSale={lastSale}
                onAddToCart={addToCart}
                onCheckout={checkout}
              />
            )}

            {activeView === 'inventory' && (
              <InventoryPanel products={filteredProducts} currency={currency} />
            )}
          </section>

          <aside className="cart-panel" aria-label="Carrito de compras">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Caja activa</p>
                <h2>Carrito</h2>
              </div>
              <span>{cartItems.length} items</span>
            </div>

            <div className="cart-items">
              {cartItems.length === 0 ? (
                <p className="empty-state">Agrega productos desde el catalogo o la caja.</p>
              ) : (
                cartItems.map((item) => (
                  <article className="cart-item" key={item.productId}>
                    <div>
                      <strong>{item.product.name}</strong>
                      <span>{currency.format(item.product.price)}</span>
                    </div>
                    <div className="quantity-controls">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        aria-label={`Restar ${item.product.name}`}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        max={item.product.stock}
                        value={item.quantity}
                        onChange={(event) => updateQuantity(item.productId, event.target.value)}
                        aria-label={`Cantidad de ${item.product.name}`}
                      />
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        aria-label={`Sumar ${item.product.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="ghost-danger"
                      type="button"
                      onClick={() => removeFromCart(item.productId)}
                    >
                      Quitar
                    </button>
                  </article>
                ))
              )}
            </div>

            <div className="checkout-box">
              <div>
                <span>Total</span>
                <strong>{currency.format(cartTotal)}</strong>
              </div>
              <button type="button" onClick={checkout} disabled={!cartItems.length}>
                Simular checkout
              </button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default App;
