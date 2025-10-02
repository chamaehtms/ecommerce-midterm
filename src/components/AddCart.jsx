import React, { useState } from 'react'

function AddCart({ cart = [], setCart }) {
  const [open, setOpen] = useState(false)



  function removeItem(id) {
    setCart((prev) => prev.filter((it) => it.id !== id))
  }

  function buyAll() {
  
    alert(`Purchased ${cart.length} item(s)`)
    setCart([])
    setOpen(false)
  }

  return (
    <div>

      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded shadow-lg flex items-center space-x-2"
        >
          <span>Cart</span>
          <span className="bg-white text-indigo-600 px-2 py-0.5 rounded text-sm">{cart.length}</span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-11/12 max-w-lg rounded shadow-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold">Your Cart</h3>
              <div className="flex items-center space-x-2">
                <button onClick={() => setOpen(false)} className="px-2 py-1 rounded bg-gray-200">Close</button>
              </div>
            </div>

            <div className="max-h-64 overflow-auto">
              {cart.length === 0 && <div className="text-gray-500">No items in cart</div>}
              {cart.map((it) => (
                <div key={it.id} className="flex items-center space-x-3 py-2 border-b">
                  <img src={it.thumbnail} alt={it.title} className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-medium">{it.title}</div>
                    <div className="text-sm text-gray-500">${it.price} × {it.qty}</div>
                  </div>
                  <div>
                    <button onClick={() => removeItem(it.id)} className="text-sm text-red-600">Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-end space-x-2">
              <button onClick={() => { setCart([]); setOpen(false) }} className="px-4 py-2 bg-gray-200 rounded">Clear</button>
              <button onClick={buyAll} className="px-4 py-2 bg-indigo-600 text-white rounded">Buy All</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AddCart
