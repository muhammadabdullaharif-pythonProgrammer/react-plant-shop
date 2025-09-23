import React from 'react'
const totalPrice = useSelector((s) => s.cart.totalPrice)


const handleIncrease = (id) => dispatch(increase(id))
const handleDecrease = (id) => dispatch(decrease(id))
const handleRemove = (id) => dispatch(removeItem(id))


const rows = Object.values(items)


return (
<div>
<h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>


<div className="bg-white rounded-lg shadow p-4">
<div className="mb-4 text-sm text-gray-600">Total items: <strong>{totalQty}</strong></div>


{rows.length === 0 ? (
<div className="py-10 text-center">
<p className="text-gray-500">Your cart is empty.</p>
<Link to="/products" className="mt-4 inline-block btn bg-green-600 text-white">Continue shopping</Link>
</div>
) : (
<>
<div className="space-y-4">
{rows.map((it) => (
<div key={it.id} className="flex items-center gap-4 border-b pb-4">
<img src={it.image} alt={it.name} className="w-20 h-20 object-cover rounded" />
<div className="flex-1">
<div className="font-semibold">{it.name}</div>
<div className="text-sm text-gray-500">Unit: ${it.price.toFixed(2)}</div>
</div>
<div className="flex items-center gap-2">
<button onClick={() => handleDecrease(it.id)} className="btn bg-gray-200">-</button>
<div className="px-3">{it.quantity}</div>
<button onClick={() => handleIncrease(it.id)} className="btn bg-gray-200">+</button>
</div>
<div className="w-28 text-right font-bold">${(it.price * it.quantity).toFixed(2)}</div>
<div>
<button onClick={() => handleRemove(it.id)} className="btn bg-red-500 text-white">Delete</button>
</div>
</div>
))}
</div>


<div className="mt-6 flex items-center justify-between">
<div>
<button onClick={() => dispatch(clearCart())} className="btn bg-gray-300">Clear Cart</button>
</div>
<div className="text-right">
<div className="text-lg">Total: <strong>${totalPrice.toFixed(2)}</strong></div>
<div className="mt-3 flex gap-2 justify-end">
<Link to="/products" className="btn bg-white border">Continue shopping</Link>
<button className="btn bg-green-600 text-white" onClick={() => alert('Coming Soon')}>Checkout</button>
</div>
</div>
</div>
</>
)}
</div>
</div>
)
}
