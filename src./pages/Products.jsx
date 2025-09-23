import React from 'react'
import productsData from '../data/products'
import ProductCard from '../components/ProductCard'
import { useSelector, useDispatch } from 'react-redux'
import { addItem } from '../features/cartSlice'


export default function Products() {
const dispatch = useDispatch()
const cartItems = useSelector((s) => s.cart.items)


// Group by category
const groups = productsData.reduce((acc, p) => {
acc[p.category] = acc[p.category] || []
acc[p.category].push(p)
return acc
}, {})


const handleAdd = (product) => {
dispatch(addItem(product))
}


return (
<div>
<h2 className="text-2xl font-bold mb-6">Products</h2>
{Object.keys(groups).map((category) => (
<section key={category} className="mb-8">
<h3 className="text-xl font-semibold mb-4">{category}</h3>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
{groups[category].map((p) => (
<ProductCard
key={p.id}
product={p}
onAdd={handleAdd}
disabled={Boolean(cartItems[p.id])}
/>
))}
</div>
</section>
))}
</div>
)
}
