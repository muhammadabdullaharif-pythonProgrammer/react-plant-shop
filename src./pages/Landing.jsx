import React from 'react'
import { Link } from 'react-router-dom'


export default function Landing() {
return (
<section className="rounded-lg overflow-hidden shadow bg-[url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center text-white">
<div className="bg-black/40 p-12">
<h1 className="text-4xl font-bold">Welcome to Plant Shop</h1>
<p className="mt-4 max-w-xl">Beautiful, healthy houseplants to brighten your home. Sustainable sourcing, plant care tips, and a friendly community.</p>
<div className="mt-6">
<Link to="/products" className="btn bg-white text-green-700">Get Started</Link>
</div>
</div>
</section>
)
}
