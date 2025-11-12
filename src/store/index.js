import { reactive } from 'vue'

const state = reactive({
  user: null,
  isAuthenticated: false,
  products: []
})

export const useStore = () => {
  // Auth methods
  const login = (username, password) => {
    // Simple authentication (in production, this would be a real API call)
    if (username && password) {
      state.user = { username }
      state.isAuthenticated = true
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('user', JSON.stringify(state.user))
      return true
    }
    return false
  }

  const logout = () => {
    state.user = null
    state.isAuthenticated = false
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
    localStorage.removeItem('products')
  }

  const checkAuth = () => {
    const isAuth = localStorage.getItem('isAuthenticated') === 'true'
    if (isAuth) {
      const user = localStorage.getItem('user')
      state.user = user ? JSON.parse(user) : null
      state.isAuthenticated = true
    }
  }

  // Product methods
  const loadProducts = () => {
    const products = localStorage.getItem('products')
    if (products) {
      state.products = JSON.parse(products)
    } else {
      // Initialize with some demo products
      state.products = [
        { id: 1, name: 'Laptop', category: 'Electronics', price: 999.99, stock: 15 },
        { id: 2, name: 'Mouse', category: 'Accessories', price: 25.99, stock: 50 },
        { id: 3, name: 'Keyboard', category: 'Accessories', price: 75.50, stock: 30 }
      ]
      saveProducts()
    }
  }

  const saveProducts = () => {
    localStorage.setItem('products', JSON.stringify(state.products))
  }

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now()
    }
    state.products.push(newProduct)
    saveProducts()
    return newProduct
  }

  const updateProduct = (id, updatedProduct) => {
    const index = state.products.findIndex(p => p.id === id)
    if (index !== -1) {
      state.products[index] = { ...updatedProduct, id }
      saveProducts()
      return true
    }
    return false
  }

  const deleteProduct = (id) => {
    const index = state.products.findIndex(p => p.id === id)
    if (index !== -1) {
      state.products.splice(index, 1)
      saveProducts()
      return true
    }
    return false
  }

  const getProduct = (id) => {
    return state.products.find(p => p.id === id)
  }

  return {
    state,
    login,
    logout,
    checkAuth,
    loadProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getProduct
  }
}
