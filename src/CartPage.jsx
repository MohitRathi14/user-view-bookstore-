import React, { useEffect, useState } from 'react'

function formatPrice(amount) {
  return amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="flex gap-4 items-center p-4 bg-white rounded-lg shadow-sm">
      <img src={item.image} alt={item.title} className="w-20 h-28 object-cover rounded" />
      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.title}</h3>
        <p className="text-sm text-gray-500">{item.author}</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex items-center border rounded-md overflow-hidden">
            <button
              onClick={() => onChangeQty(item.id, Math.max(1, item.qty - 1))}
              className="px-3 py-1 text-gray-700 hover:bg-gray-100"
            >
              -
            </button>
            <div className="px-4 py-1 bg-gray-50 text-gray-800">{item.qty}</div>
            <button
              onClick={() => onChangeQty(item.id, item.qty + 1)}
              className="px-3 py-1 text-gray-700 hover:bg-gray-100"
            >
              +
            </button>
          </div>
          <div className="text-lg font-medium text-gray-800">{formatPrice(item.price * item.qty)}</div>
        </div>
      </div>
      <div>
        <button
          onClick={() => onRemove(item.id)}
          className="text-sm text-red-600 hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default function CartPage() {
  // Try to hydrate from localStorage if available, otherwise provide sample items for demo
  const sample = [
    {
      id: 'b1',
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      price: 32.99,
      qty: 1,
      image: 'https://via.placeholder.com/120x180.png?text=Pragmatic',
    },
    {
      id: 'b2',
      title: 'Clean Code',
      author: 'Robert C. Martin',
      price: 28.5,
      qty: 2,
      image: 'https://via.placeholder.com/120x180.png?text=Clean+Code',
    },
  ]

  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart:v1')
      return raw ? JSON.parse(raw) : sample
    } catch (e) {
      return sample
    }
  })

  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)

  useEffect(() => {
    try {
      localStorage.setItem('cart:v1', JSON.stringify(cartItems))
    } catch (e) {
      // ignore storage errors
    }
  }, [cartItems])

  function changeQty(id, qty) {
    setCartItems(prev => prev.map(it => (it.id === id ? { ...it, qty } : it)))
  }

  function removeItem(id) {
    setCartItems(prev => prev.filter(it => it.id !== id))
  }

  function subtotal() {
    return cartItems.reduce((s, it) => s + it.price * it.qty, 0)
  }

  function applyCoupon() {
    const code = coupon.trim().toUpperCase()
    if (code === 'SAVE10') {
      setDiscount(0.1)
    } else if (code === 'SAVE20') {
      setDiscount(0.2)
    } else {
      setDiscount(0)
      // show a small alert for invalid code — lightweight feedback
      alert('Invalid coupon. Try SAVE10 or SAVE20')
    }
  }

  const sub = subtotal()
  const discountAmount = sub * discount
  const shipping = sub > 50 || sub === 0 ? 0 : 5.99
  const tax = (sub - discountAmount) * 0.07
  const total = sub - discountAmount + shipping + tax

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <svg className="mx-auto mb-6 w-40 h-40 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="8" fill="#F3F4F6" />
              <path d="M20 24h24l-4 18H24z" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="27" cy="48" r="3" fill="#D1D5DB" />
              <circle cx="43" cy="48" r="3" fill="#D1D5DB" />
            </svg>
            <h2 className="text-xl font-semibold text-gray-800">Your cart is empty</h2>
            <p className="text-gray-500 mt-2">Looks like you haven't added any books yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-700">Items ({cartItems.length})</h2>
                <button
                  onClick={() => { setCartItems([]); setDiscount(0); setCoupon('') }}
                  className="text-sm text-red-600 hover:underline"
                >
                  Clear cart
                </button>
              </div>

              <div className="space-y-3">
                {cartItems.map(item => (
                  <CartItem key={item.id} item={item} onChangeQty={changeQty} onRemove={removeItem} />
                ))}
              </div>
            </div>

            <aside className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Order summary</h3>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-600"> <span>Subtotal</span> <span>{formatPrice(sub)}</span> </div>
                <div className="flex justify-between text-gray-600"> <span>Discount</span> <span>-{formatPrice(discountAmount)}</span> </div>
                <div className="flex justify-between text-gray-600"> <span>Shipping</span> <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span> </div>
                <div className="flex justify-between text-gray-600"> <span>Tax (7%)</span> <span>{formatPrice(tax)}</span> </div>
                <div className="border-t pt-3 mt-3 flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-gray-900">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-sm font-medium text-gray-700">Have a coupon?</label>
                <div className="mt-2 flex gap-2">
                  <input
                    value={coupon}
                    onChange={e => setCoupon(e.target.value)}
                    type="text"
                    placeholder="Enter code (e.g. SAVE10)"
                    className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Apply
                  </button>
                </div>
                {discount > 0 && (
                  <p className="mt-2 text-sm text-green-600">Coupon applied: {Math.round(discount * 100)}% off</p>
                )}
              </div>

              <button
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-md shadow hover:bg-emerald-700"
                onClick={() => alert('Proceeding to checkout — demo only')}
              >
                Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
