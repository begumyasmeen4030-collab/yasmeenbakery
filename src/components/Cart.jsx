import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

export default function Cart({ isOpen, setIsOpen, items, removeItem, updateQuantity }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(false)}
      />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Your Cart ({items.length})</h3>
          <button className="cart-close-btn" onClick={() => setIsOpen(false)} id="close-cart">
            <X size={20} />
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={48} />
              <p>Your cart is empty</p>
              <p style={{ fontSize: '0.82rem' }}>Add some delicious treats!</p>
            </div>
          ) : (
            items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    background: 'linear-gradient(135deg, #F5EDE3, #E8D5C4)',
                  }}>
                    {item.emoji}
                  </div>
                </div>
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                  <div className="cart-item-qty">
                    <button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <button className="cart-remove-btn" onClick={() => removeItem(item.id)} aria-label="Remove item">
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="cart-checkout-btn" id="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}
