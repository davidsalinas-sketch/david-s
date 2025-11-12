<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Reportes de Inventario</h2>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <h3 class="text-lg font-semibold mb-2">Valor Total Inventario</h3>
        <p class="text-3xl font-bold">${{ totalInventoryValue.toFixed(2) }}</p>
      </div>

      <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
        <h3 class="text-lg font-semibold mb-2">Total Unidades</h3>
        <p class="text-3xl font-bold">{{ totalUnits }}</p>
      </div>

      <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <h3 class="text-lg font-semibold mb-2">Precio Promedio</h3>
        <p class="text-3xl font-bold">${{ averagePrice.toFixed(2) }}</p>
      </div>
    </div>

    <!-- Stock Status -->
    <div class="bg-white rounded-lg shadow mb-8">
      <div class="p-6 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-800">Estado del Stock</h3>
      </div>
      <div class="p-6">
        <div class="space-y-4">
          <div>
            <div class="flex justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Stock Normal</span>
              <span class="text-sm font-medium text-gray-700">{{ normalStockCount }} productos</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div
                class="bg-green-500 h-3 rounded-full"
                :style="{ width: normalStockPercentage + '%' }"
              ></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Stock Bajo</span>
              <span class="text-sm font-medium text-gray-700">{{ lowStockCount }} productos</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-3">
              <div
                class="bg-red-500 h-3 rounded-full"
                :style="{ width: lowStockPercentage + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Products by Category -->
    <div class="bg-white rounded-lg shadow mb-8">
      <div class="p-6 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-800">Productos por Categoría</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Productos</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Total</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="stat in categoryStats" :key="stat.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ stat.name }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ stat.productCount }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ stat.totalStock }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${{ stat.totalValue.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Low Stock Products -->
    <div v-if="productStore.lowStockProducts.length > 0" class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-800">Productos con Stock Bajo</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Actual</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Mínimo</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Diferencia</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="product in productStore.lowStockProducts" :key="product.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ product.sku }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-bold text-red-600">{{ product.stock }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ product.minStock }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-medium text-red-600">-{{ product.minStock - product.stock }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductStore } from '@/store/product'
import { useCategoryStore } from '@/store/category'

const productStore = useProductStore()
const categoryStore = useCategoryStore()

const totalInventoryValue = computed(() => productStore.totalStockValue)

const totalUnits = computed(() => {
  return productStore.products.reduce((sum, p) => sum + p.stock, 0)
})

const averagePrice = computed(() => {
  if (productStore.products.length === 0) return 0
  const total = productStore.products.reduce((sum, p) => sum + p.price, 0)
  return total / productStore.products.length
})

const normalStockCount = computed(() => {
  return productStore.products.filter(p => p.stock > p.minStock).length
})

const lowStockCount = computed(() => {
  return productStore.lowStockProducts.length
})

const normalStockPercentage = computed(() => {
  if (productStore.products.length === 0) return 0
  return (normalStockCount.value / productStore.products.length) * 100
})

const lowStockPercentage = computed(() => {
  if (productStore.products.length === 0) return 0
  return (lowStockCount.value / productStore.products.length) * 100
})

const categoryStats = computed(() => {
  return categoryStore.categories.map(category => {
    const products = productStore.getProductsByCategory(category.id)
    return {
      id: category.id,
      name: category.name,
      productCount: products.length,
      totalStock: products.reduce((sum, p) => sum + p.stock, 0),
      totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
    }
  })
})
</script>
