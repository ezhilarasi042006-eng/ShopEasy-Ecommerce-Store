
import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import useProducts from '../hooks/useProducts'

function Home() {
  const { products, categories, loading, error } = useProducts()

  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortOrder, setSortOrder] = useState('default')

  if (loading) {
  return <h2 className="loading-message">Loading products...</h2>
}

if (error) {
  return <h2 className="error-message">Error: {error}</h2>
}


const filteredProducts = products.filter((product) => {
  const matchesCategory =
    selectedCategory === 'all' ||
    product.category === selectedCategory

  const searchWords = searchTerm
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  const searchableText = [
    product.title,
    product.description,
    product.category
  ]
    .join(' ')
    .toLowerCase()

  const searchableWords = searchableText
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

  const matchesSearch =
    searchWords.length === 0 ||
    searchWords.every((word) => searchableWords.includes(word))

  return matchesCategory && matchesSearch
})

const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOrder === 'low-to-high') {
    return a.price - b.price
  }

  if (sortOrder === 'high-to-low') {
    return b.price - a.price
  }

  return 0
})

  return (
    <div>
      <h1>Welcome to ShopEasy</h1>
      <p>Discover amazing products at great prices.</p>

      <div>
        <label htmlFor="category">Filter by Category: </label>
        <div>
  <label htmlFor="search">Search Products: </label>

  <input
    type="text"
    id="search"
    placeholder="Search products..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>

        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

<div>
  <label htmlFor="sort">Sort by Price: </label>

  <select
    id="sort"
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">Default</option>
    <option value="low-to-high">Low to High</option>
    <option value="high-to-low">High to Low</option>
  </select>
</div>

<div className="product-grid">
  {sortedProducts.length > 0 ? (
    sortedProducts.map((product) => (
      <ProductCard
  key={product.id}
  product={product}
/>
      
    ))
  ) : (
    <h2 className="empty-message">
  No products found. Try a different search!
</h2>
  )}
</div>

    </div>
  )
}
export default Home
