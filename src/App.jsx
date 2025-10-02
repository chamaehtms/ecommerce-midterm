import React, { useEffect, useState } from 'react'
import Card from './components/Card'
import AddCart from './components/AddCart'



function App() {
  const [products, setProducts] = useState([])
 
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [category, setCategory] = useState('')


  useEffect(() => {
    
    async function fetchProducts() {
      try {
        const res = await fetch('https://dummyjson.com/products')
        const data = await res.json()
         setProducts(data.products || [])
      } catch (err) {
        console.error('Failed to fetch products', err)
      } 
    }
    fetchProducts()
  }, [])

  const categories = Array.from(new Set(products.map((p) => p.category).filter(Boolean)))


  const filteredProducts = (() => {
    let list = products

  
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) => (p.title || '').toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q),
      )
    }

  
    if (category) {
      list = list.filter((p) => p.category === category)
    }

    
    const min = parseFloat(minPrice)
    const max = parseFloat(maxPrice)
    if (!Number.isNaN(min)) list = list.filter((p) => p.price >= min)
    if (!Number.isNaN(max)) list = list.filter((p) => p.price <= max)

    
    if (sort !== 'default') {
      list = list.slice() 
      if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
      else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    }

    return list
  })()





  return (

    <div className="min-h-screen bg-gray-90">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Products</h1>

          <div className="bg-white shadow-sm rounded p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:space-x-4 gap-3">
              <div className="flex-1">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products"
                  className="w-full border border-gray-200 rounded px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="w-full md:w-48">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full border border-gray-200 rounded px-3 py-2 bg-white"
                >
                  <option value="default">Sort</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              <div className="flex items-center space-x-2 w-full md:w-64">
                <input
                  type="number"
                  min="0"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-1/2 border border-gray-200 rounded px-2 py-2"
                />
                <input
                  type="number"
                  min="0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-1/2 border border-gray-200 rounded px-2 py-2"
                />
              </div>
              <div className="w-full md:w-56">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-gray-200 rounded px-3 py-2 bg-white"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((p) => (
              <Card key={p.id} product={p} addToCart={(prod) => {
                setCart((prev) => {
                  const exists = prev.find((it) => it.id === prod.id)
                  if (exists) return prev.map((it) => it.id === prod.id ? { ...it, qty: it.qty + 1 } : it)
                  return [...prev, { id: prod.id, title: prod.title, price: prod.price, thumbnail: prod.thumbnail, qty: 1 }]
                })
              }} />
            ))}
          </div>
        

      </main>

      <AddCart cart={cart} setCart={setCart} />
    </div>
  )
}

export default App
