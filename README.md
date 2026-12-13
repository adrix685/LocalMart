## GitHub Repository

https://github.com/adrix685/LocalMart

# LocalMart – Fashion E-commerce Platform

LocalMart is a fashion e-commerce web application where customers can explore clothing, footwear and accessories, add products to their cart, and place orders through a simple shopping experience.

The project includes a React frontend and a separate Node.js and Express backend with product management APIs.

## Features

### Frontend
- Modern and responsive fashion-store homepage.
- Men's and Women's collection sections.
- Product catalogue with product images.
- Search products by name.
- Filter products by category.
- Sort products by price.
- View individual product details.
- Add products to cart.
- Update product quantities and remove items.
- Checkout form with validation.
- Order success page.
- Order history.
- Cart and order data persistence using localStorage.

### Backend
- REST API built with Node.js and Express.
- Retrieve all products.
- Retrieve a product by ID.
- Filter products by category.
- Add new products.
- Update existing products.
- Partially update products.
- Delete products.
- Basic product input validation.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router
- Context API
- localStorage

**Backend**
- Node.js
- Express.js
- REST API
- JSON

**Development Tools**
- Visual Studio Code
- Thunder Client / Postman
- Git and GitHub

## Project Structure

```text
LocalMart/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/adrix685/LocalMart
```

### 2. Open the project

```bash
cd LocalMart
```

### 3. Start the backend

```bash
cd backend
npm install
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Backend API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| GET | `/api/products/category/:category` | Filter by category |
| POST | `/api/products` | Add a product |
| PUT | `/api/products/:id` | Update a product |
| PATCH | `/api/products/:id` | Partially update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Data Storage

- Frontend cart and order information are stored using browser localStorage.
- Frontend product catalogue uses local JavaScript product data.
- Backend product records are stored in an in-memory array and reset when the server restarts.

## Future Improvements

- Connect frontend products with backend APIs.
- Add MongoDB database integration.
- Implement customer authentication and authorization.
- Integrate a secure payment gateway.
- Add product reviews and ratings.
- Deploy the application online.

## Project Purpose

This project was developed to practise frontend development, React components, state management, e-commerce workflows, REST API development, CRUD operations and backend validation.

---

**LocalMart – Fashion for Everyone.**