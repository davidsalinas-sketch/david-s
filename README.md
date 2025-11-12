# Sistema de Inventario Vue.js

Aplicación de inventario desarrollada con Vue.js para gestionar productos, categorías y existencias.

## 🚀 Características

- **Autenticación**: Sistema de login con validación de credenciales
- **Dashboard**: Panel principal con estadísticas en tiempo real
  - Total de productos
  - Número de categorías
  - Valor total del inventario
  - Alertas de stock bajo
- **Gestión de Productos**: CRUD completo
  - Crear, editar y eliminar productos
  - Seguimiento de stock con alertas
  - Asignación de categorías
  - SKU único por producto
  - Stock mínimo configurable
- **Gestión de Categorías**: CRUD completo
  - Crear, editar y eliminar categorías
  - Vista de productos por categoría
  - Protección contra eliminación de categorías en uso
- **Reportes**: Análisis detallado del inventario
  - Valor total del inventario
  - Estadísticas por categoría
  - Productos con stock bajo
  - Gráficos de estado del stock
- **Navegación**: Vue Router con rutas protegidas
- **Diseño**: Interfaz moderna con Tailwind CSS

## 🛠️ Tecnologías

- **Vue 3**: Framework JavaScript progresivo
- **Vite**: Build tool ultrarrápido
- **Vue Router**: Enrutamiento oficial de Vue
- **Pinia**: State management oficial de Vue
- **Tailwind CSS**: Framework CSS utility-first

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar compilación
npm run preview
```

## 🎯 Uso

1. **Acceder a la aplicación**: Navega a `http://localhost:5173/`
2. **Login**: Usa cualquier usuario y contraseña (demo)
3. **Dashboard**: Visualiza las estadísticas del inventario
4. **Productos**: 
   - Click en "Nuevo Producto" para agregar
   - Click en "Editar" para modificar
   - Click en "Eliminar" para borrar
5. **Categorías**:
   - Click en "Nueva Categoría" para agregar
   - Click en "Editar" para modificar
   - Click en "Eliminar" para borrar (solo si no tiene productos)
6. **Reportes**: Visualiza análisis detallados del inventario

## 📁 Estructura del Proyecto

```
src/
├── assets/          # Archivos CSS y recursos estáticos
├── components/      # Componentes Vue reutilizables
├── views/           # Vistas/páginas de la aplicación
│   ├── LoginView.vue
│   ├── LayoutView.vue
│   ├── DashboardView.vue
│   ├── ProductsView.vue
│   ├── CategoriesView.vue
│   └── ReportsView.vue
├── store/           # Estado global con Pinia
│   ├── auth.js      # Autenticación
│   ├── product.js   # Productos
│   └── category.js  # Categorías
├── router/          # Configuración de rutas
│   └── index.js
├── App.vue          # Componente raíz
└── main.js          # Punto de entrada
```

## 🔒 Autenticación

El sistema usa autenticación básica almacenada en localStorage. En producción, se debe implementar:
- API backend con JWT
- Validación segura de credenciales
- Refresh tokens
- Protección CSRF

## 📸 Capturas de Pantalla

### Login
![Login](https://github.com/user-attachments/assets/d447e8da-06d4-4ac8-9c2b-4b082feea7d9)

### Dashboard
![Dashboard](https://github.com/user-attachments/assets/d6d5e02c-c750-425f-9c94-e97d6350072a)

### Gestión de Productos
![Products](https://github.com/user-attachments/assets/af000feb-623b-476e-b450-8f97cfdadcdf)

### Modal de Producto
![Product Modal](https://github.com/user-attachments/assets/daa20547-947c-4a45-8186-597991f77813)

### Gestión de Categorías
![Categories](https://github.com/user-attachments/assets/6bde746b-cdbe-414c-b1c2-e9f40f891bd3)

## 🚧 Próximas Mejoras

- Integración con backend API
- Exportación de reportes a PDF/Excel
- Búsqueda y filtrado avanzado
- Historial de movimientos de inventario
- Gestión de usuarios y permisos
- Modo oscuro
- Internacionalización (i18n)

## 📄 Licencia

ISC

## 👨‍💻 Autor

David Salinas
