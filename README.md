# Inventory Management System

Aplicación de inventario desarrollada con Vue.js para gestionar productos, categorías y existencias.

## Features

✨ **Complete Inventory Management System** with:
- 🔐 **Login/Authentication** - Simple authentication system with localStorage
- 📦 **Product Management** - Full CRUD operations (Create, Read, Update, Delete)
- 📊 **Dashboard** - Clean and intuitive interface for managing inventory
- 💾 **Local Storage** - Data persistence using browser localStorage
- 🎨 **Modern UI** - Responsive design with gradient backgrounds and modal dialogs
- 📈 **Stock Indicators** - Color-coded stock levels (in-stock, low-stock, out-of-stock)

## Technologies Used

- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router 4** - Official router for Vue.js
- **Vite** - Next generation frontend tooling
- **JavaScript ES6+** - Modern JavaScript features
- **CSS3** - Custom styling with flexbox and grid

## Project Structure

```
david-s/
├── src/
│   ├── components/        # Reusable Vue components
│   ├── views/            # Page components
│   │   ├── Login.vue     # Login page
│   │   └── Dashboard.vue # Main dashboard with CRUD
│   ├── router/           # Vue Router configuration
│   │   └── index.js      # Routes and navigation guards
│   ├── store/            # State management
│   │   └── index.js      # Product and auth store
│   ├── App.vue           # Root component
│   ├── main.js           # Application entry point
│   └── style.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML entry point
└── package.json          # Dependencies and scripts
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/davidsalinas-sketch/david-s.git
cd david-s
```

2. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

## Build

Build for production:
```bash
npm run build
```

The built files will be in the `dist/` directory.

## Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Usage

### Login
1. Navigate to the application
2. Enter any username and password (demo authentication)
3. Click "Login" to access the dashboard

### Managing Products

#### View Products
- The dashboard displays all products in a table with:
  - ID, Name, Category, Price, Stock
  - Color-coded stock indicators
  - Edit and Delete actions

#### Add New Product
1. Click "+ Add New Product" button
2. Fill in the product details:
   - Product Name
   - Category
   - Price
   - Stock quantity
3. Click "Create" to add the product

#### Edit Product
1. Click "Edit" button on any product row
2. Update the desired fields
3. Click "Update" to save changes

#### Delete Product
1. Click "Delete" button on any product row
2. Confirm the deletion in the modal
3. Product will be removed from inventory

### Logout
Click the "Logout" button in the header to end your session

## Default Demo Products

The application comes with 3 demo products:
- Laptop - Electronics - $999.99 - 15 units
- Mouse - Accessories - $25.99 - 50 units  
- Keyboard - Accessories - $75.50 - 30 units

## Data Persistence

All data is stored in the browser's localStorage:
- User authentication state
- Product inventory
- Changes persist across browser sessions

To reset the application, clear the browser's localStorage.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
