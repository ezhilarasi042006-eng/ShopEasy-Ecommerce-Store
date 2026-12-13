
import { useState, useEffect } from 'react'

function useProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsResponse, categoriesResponse] =
          await Promise.all([
            fetch('https://fakestoreapi.com/products'),
            fetch('https://fakestoreapi.com/products/categories')
          ])

        if (!productsResponse.ok || !categoriesResponse.ok) {
          throw new Error('Failed to fetch store data')
        }

        const productsData = await productsResponse.json()
        const categoriesData = await categoriesResponse.json()

        setProducts(productsData)
        setCategories(categoriesData)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { products, categories, loading, error }
}

export default useProducts
