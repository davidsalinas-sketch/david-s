import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([
    { id: 1, name: 'Electrónica', description: 'Dispositivos y accesorios electrónicos' },
    { id: 2, name: 'Ropa', description: 'Prendas de vestir y accesorios' },
    { id: 3, name: 'Alimentos', description: 'Productos alimenticios' },
    { id: 4, name: 'Hogar', description: 'Artículos para el hogar' }
  ])

  const nextId = ref(5)

  const categoryList = computed(() => categories.value)

  function addCategory(category) {
    categories.value.push({
      id: nextId.value++,
      ...category
    })
  }

  function updateCategory(id, updatedCategory) {
    const index = categories.value.findIndex(c => c.id === id)
    if (index !== -1) {
      categories.value[index] = { ...categories.value[index], ...updatedCategory }
    }
  }

  function deleteCategory(id) {
    const index = categories.value.findIndex(c => c.id === id)
    if (index !== -1) {
      categories.value.splice(index, 1)
    }
  }

  function getCategoryById(id) {
    return categories.value.find(c => c.id === id)
  }

  return {
    categories,
    categoryList,
    addCategory,
    updateCategory,
    deleteCategory,
    getCategoryById
  }
})
