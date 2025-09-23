import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'


export default function Header() {
const total = useSelector((s) => s.cart.totalQuantity)


return (
<header className="bg-white shadow">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">PL</div>
<div>
<div className="font-bold">Plant Shop</div>
<div className="text-xs text-gray-500">Home of healthy plants</div>
</div>
</Link>


<nav className="flex items-center gap-6">
<NavLink to="/products" className={({isActive}) => isActive ? 'text-green-600 font-semibold' : 'text-gray-700'}>Products</NavLink>
<NavLink to="/cart" className={({isActive}) => isActive ? 'text-green-600 font-semibold' : 'text-gray-700'}>
<span className="relative inline-flex items-center">
<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 6m5-6v6m4-6v6m1 0h3" />
</svg>
{total > 0 && (
<span className="absolute -right-2 -top-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{total}</span>
)}
</span>
</NavLink>
</nav>
</div>
</header>
)
}
