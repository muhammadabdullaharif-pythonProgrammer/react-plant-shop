import React from 'react'


export default function ProductCard({ product, onAdd, disabled }) {
return (
<div className="bg-white rounded-lg shadow p-4 flex flex-col">
<img src={product.image} alt={product.name} className="h-40 w-full object-cover rounded-md mb-4" />
<div className="flex-1">
<h3 className="font-semibold">{product.name}</h3>
<p className="text-sm text-gray-500">{product.category}</p>
</div>
<div className="mt-4 flex items-center justify-between">
<div className="font-bold">${product.price.toFixed(2)}</div>
<button
onClick={() => onAdd(product)}
disabled={disabled}
className={`btn ${disabled ? 'bg-gray-300 text-gray-700 cursor-not-allowed' : 'bg-green-600 text-white'}`}>
{disabled ? 'Added' : 'Add to Cart'}
</button>
</div>
</div>
)
}
