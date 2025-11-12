<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <h1>Inventory Management Dashboard</h1>
      <div class="user-info">
        <span>Welcome, {{ store.state.user?.username }}</span>
        <button @click="handleLogout" class="btn-logout">Logout</button>
      </div>
    </header>

    <main class="dashboard-content">
      <div class="actions-bar">
        <button @click="showAddForm" class="btn-primary">
          <span>+ Add New Product</span>
        </button>
      </div>

      <!-- Product Form Modal -->
      <div v-if="showForm" class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ editingProduct ? 'Edit Product' : 'Add New Product' }}</h2>
            <button @click="closeForm" class="close-btn">&times;</button>
          </div>
          <form @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="name">Product Name *</label>
              <input
                type="text"
                id="name"
                v-model="formData.name"
                required
                placeholder="Enter product name"
              />
            </div>
            <div class="form-group">
              <label for="category">Category *</label>
              <input
                type="text"
                id="category"
                v-model="formData.category"
                required
                placeholder="Enter category"
              />
            </div>
            <div class="form-group">
              <label for="price">Price *</label>
              <input
                type="number"
                id="price"
                v-model="formData.price"
                step="0.01"
                min="0"
                required
                placeholder="0.00"
              />
            </div>
            <div class="form-group">
              <label for="stock">Stock *</label>
              <input
                type="number"
                id="stock"
                v-model="formData.stock"
                min="0"
                required
                placeholder="0"
              />
            </div>
            <div class="form-actions">
              <button type="button" @click="closeForm" class="btn-secondary">Cancel</button>
              <button type="submit" class="btn-primary">
                {{ editingProduct ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Products Table -->
      <div class="products-section">
        <h2>Products List</h2>
        <div v-if="store.state.products.length === 0" class="empty-state">
          No products found. Click "Add New Product" to create one.
        </div>
        <table v-else class="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in store.state.products" :key="product.id">
              <td>{{ product.id }}</td>
              <td>{{ product.name }}</td>
              <td>{{ product.category }}</td>
              <td>${{ product.price.toFixed(2) }}</td>
              <td>
                <span :class="['stock-badge', getStockClass(product.stock)]">
                  {{ product.stock }}
                </span>
              </td>
              <td class="actions">
                <button @click="editProduct(product)" class="btn-edit">Edit</button>
                <button @click="confirmDelete(product)" class="btn-delete">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Delete Confirmation Modal -->
      <div v-if="showDeleteConfirm" class="modal">
        <div class="modal-content small">
          <h2>Confirm Delete</h2>
          <p>Are you sure you want to delete "{{ productToDelete?.name }}"?</p>
          <div class="form-actions">
            <button @click="showDeleteConfirm = false" class="btn-secondary">Cancel</button>
            <button @click="handleDelete" class="btn-delete">Delete</button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from '../store'

const router = useRouter()
const store = useStore()

const showForm = ref(false)
const editingProduct = ref(null)
const showDeleteConfirm = ref(false)
const productToDelete = ref(null)

const formData = ref({
  name: '',
  category: '',
  price: 0,
  stock: 0
})

onMounted(() => {
  store.checkAuth()
  store.loadProducts()
})

const showAddForm = () => {
  editingProduct.value = null
  formData.value = {
    name: '',
    category: '',
    price: 0,
    stock: 0
  }
  showForm.value = true
}

const editProduct = (product) => {
  editingProduct.value = product
  formData.value = {
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock
  }
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  editingProduct.value = null
}

const handleSubmit = () => {
  if (editingProduct.value) {
    store.updateProduct(editingProduct.value.id, formData.value)
  } else {
    store.addProduct(formData.value)
  }
  closeForm()
}

const confirmDelete = (product) => {
  productToDelete.value = product
  showDeleteConfirm.value = true
}

const handleDelete = () => {
  if (productToDelete.value) {
    store.deleteProduct(productToDelete.value.id)
  }
  showDeleteConfirm.value = false
  productToDelete.value = null
}

const handleLogout = () => {
  store.logout()
  router.push('/login')
}

const getStockClass = (stock) => {
  if (stock === 0) return 'out-of-stock'
  if (stock < 10) return 'low-stock'
  return 'in-stock'
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f5f5;
}

.dashboard-header {
  background: white;
  padding: 1.5rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dashboard-header h1 {
  margin: 0;
  color: #333;
  font-size: 1.5rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-info span {
  color: #666;
}

.btn-logout {
  padding: 0.5rem 1rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

.btn-logout:hover {
  background: #c0392b;
}

.dashboard-content {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.actions-bar {
  margin-bottom: 2rem;
}

.btn-primary {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
}

.btn-primary:hover {
  background: #5568d3;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background: #95a5a6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.btn-secondary:hover {
  background: #7f8c8d;
}

.products-section {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.products-section h2 {
  margin-top: 0;
  color: #333;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.products-table {
  width: 100%;
  border-collapse: collapse;
}

.products-table th,
.products-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.products-table th {
  background: #f8f9fa;
  font-weight: 600;
  color: #333;
}

.products-table tbody tr:hover {
  background: #f8f9fa;
}

.stock-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 500;
}

.in-stock {
  background: #d4edda;
  color: #155724;
}

.low-stock {
  background: #fff3cd;
  color: #856404;
}

.out-of-stock {
  background: #f8d7da;
  color: #721c24;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.btn-edit {
  padding: 0.5rem 1rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-edit:hover {
  background: #2980b9;
}

.btn-delete {
  padding: 0.5rem 1rem;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-delete:hover {
  background: #c0392b;
}

/* Modal Styles */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content.small {
  max-width: 400px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.modal-header h2 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #666;
  line-height: 1;
  padding: 0;
}

.close-btn:hover {
  color: #333;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
}
</style>
