import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductStore = defineStore('product', () => {
  const products = ref([
    { 
      id: 1, 
      name: 'Laptop Dell XPS 13', 
      description: 'Laptop de alto rendimiento', 
      price: 1299.99, 
      stock: 15, 
      categoryId: 1,
      sku: 'DELL-XPS-001',
      minStock: 5
    },
    { 
      id: 2, 
      name: 'iPhone 15 Pro', 
      description: 'Smartphone Apple última generación', 
      price: 999.99, 
      stock: 25, 
      categoryId: 1,
      sku: 'APPL-IPH-001',
      minStock: 10
    },
    { 
      id: 3, 
      name: 'Camiseta Nike', 
      description: 'Camiseta deportiva', 
      price: 29.99, 
      stock: 100, 
      categoryId: 2,
      sku: 'NIKE-SHT-001',
      minStock: 20
    },
    { 
      id: 4, 
      name: 'Café Premium 1kg', 
      description: 'Café de origen colombiano', 
      price: 15.99, 
      stock: 50, 
      categoryId: 3,
      sku: 'CAFE-PRE-001',
      minStock: 15
    }
  ])

  const nextId = ref(5)

  const productList = computed(() => products.value)
  
  const lowStockProducts = computed(() => 
    products.value.filter(p => p.stock <= p.minStock)
  )

  const totalProducts = computed(() => products.value.length)
  
  const totalStockValue = computed(() => 
    products.value.reduce((sum, p) => sum + (p.price * p.stock), 0)
  )

  function addProduct(product) {
    products.value.push({
      id: nextId.value++,
      ...product
    })
  }

  function updateProduct(id, updatedProduct) {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updatedProduct }
    }
  }

  function deleteProduct(id) {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value.splice(index, 1)
    }
  }

  function getProductById(id) {
    return products.value.find(p => p.id === id)
  }

  function updateStock(id, quantity) {
    const product = products.value.find(p => p.id === id)
    if (product) {
      product.stock = quantity
    }
  }

  function getProductsByCategory(categoryId) {
    return products.value.filter(p => p.categoryId === categoryId)
  }

  return {
    products,
    productList,
    lowStockProducts,
    totalProducts,
    totalStockValue,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    updateStock,
    getProductsByCategory
  }
})
