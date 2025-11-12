<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Gestión de Categorías</h2>
      <button
        @click="openModal()"
        class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex items-center"
      >
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
        </svg>
        Nueva Categoría
      </button>
    </div>

    <!-- Categories Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="category in categoryStore.categories"
        :key="category.id"
        class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
      >
        <div class="flex justify-between items-start mb-4">
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-800 mb-2">{{ category.name }}</h3>
            <p class="text-gray-600 text-sm">{{ category.description }}</p>
          </div>
          <div class="bg-blue-100 p-2 rounded-full">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
            </svg>
          </div>
        </div>
        
        <div class="mb-4">
          <p class="text-sm text-gray-500">
            {{ getProductCount(category.id) }} producto(s)
          </p>
        </div>

        <div class="flex space-x-2">
          <button
            @click="openModal(category)"
            class="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 transition text-sm font-medium"
          >
            Editar
          </button>
          <button
            @click="deleteCategory(category.id)"
            class="flex-1 px-3 py-2 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition text-sm font-medium"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h3 class="text-xl font-bold text-gray-800 mb-6">
          {{ editingCategory ? 'Editar Categoría' : 'Nueva Categoría' }}
        </h3>

        <form @submit.prevent="saveCategory" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
            <input
              v-model="form.name"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Nombre de la categoría"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
            <textarea
              v-model="form.description"
              rows="4"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Descripción de la categoría"
            ></textarea>
          </div>

          <div class="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              {{ editingCategory ? 'Actualizar' : 'Crear' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useCategoryStore } from '@/store/category'
import { useProductStore } from '@/store/product'

const categoryStore = useCategoryStore()
const productStore = useProductStore()

const showModal = ref(false)
const editingCategory = ref(null)
const form = reactive({
  name: '',
  description: ''
})

const getProductCount = (categoryId) => {
  return productStore.getProductsByCategory(categoryId).length
}

const openModal = (category = null) => {
  if (category) {
    editingCategory.value = category
    form.name = category.name
    form.description = category.description
  } else {
    editingCategory.value = null
    resetForm()
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  resetForm()
}

const resetForm = () => {
  form.name = ''
  form.description = ''
}

const saveCategory = () => {
  if (editingCategory.value) {
    categoryStore.updateCategory(editingCategory.value.id, { ...form })
  } else {
    categoryStore.addCategory({ ...form })
  }
  closeModal()
}

const deleteCategory = (id) => {
  const productCount = getProductCount(id)
  if (productCount > 0) {
    alert(`No se puede eliminar esta categoría porque tiene ${productCount} producto(s) asociado(s)`)
    return
  }
  
  if (confirm('¿Estás seguro de eliminar esta categoría?')) {
    categoryStore.deleteCategory(id)
  }
}
</script>
