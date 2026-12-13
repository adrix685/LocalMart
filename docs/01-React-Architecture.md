# Lesson 1: Understanding React Project Architecture

## 1. What is src?

`src` stands for Source.

It contains the source code of our React application.

## 2. Project Folder Structure

```text
src/
├── components/
├── pages/
├── context/
├── data/
├── App.jsx
├── App.css
└── main.jsx
```

## 3. Purpose of Each Folder

### A. components/
- Stores reusable UI elements.
- Components can be used on multiple pages.
- Example: Navbar.jsx, ProductCard.jsx.

### B. pages/
- Stores complete website pages.
- Example: Home.jsx, Products.jsx, Cart.jsx, Checkout.jsx.

### C. context/
- Stores shared application state.
- Helps components access common data.
- Example: CartContext.jsx.
- Used for sharing cart and order information.

### D. data/
- Stores application data.
- Example: products.js.
- Contains product names, prices, categories and images.

### E. App.jsx
- Main application component.
- Organises pages and routes.

### F. main.jsx
- Entry point of the React application.
- Renders App into the HTML page.
- Wraps the application with BrowserRouter and CartProvider.

## 4. Important Concepts

- Reusability: Use a component multiple times.
- Separation of concerns: Keep different responsibilities in separate files.
- Context API: Share state between components.
- Routing: Navigate between different pages.

## 5. LocalMart Examples

| File | Purpose |
|---|---|
| Navbar.jsx | Navigation bar |
| ProductCard.jsx | Reusable product display |
| Products.jsx | Product listing page |
| Cart.jsx | Shopping cart |
| CartContext.jsx | Shared cart and order state |
| products.js | Product information |

## 6. Hackathon Interview Questions

1. Why do we create separate folders in React?
2. What is the purpose of the components folder?
3. What is the difference between components and pages?
4. Why do we use Context API?
5. What is the role of main.jsx?

## 7. My Practice

- [ ] Explain the folder structure without looking at notes.
- [ ] Explain the purpose of each folder.
- [ ] Create a basic React folder structure independently.
- [ ] Explain how LocalMart uses these folders.



Lesson 1 — Hackathon Interview Answers
1. Why do we create separate folders in React?
Answer:

We create separate folders to organise our project and maintain clean, readable code. Each folder has a specific responsibility, which makes the application easier to understand, maintain, debug and scale.

Example: In LocalMart, we separate pages, reusable components, shared state and product data.
2. What is the purpose of the components folder?
Answer:

The components folder stores reusable UI elements that can be used in multiple parts of our application.

Instead of writing the same code repeatedly, we create a component once and reuse it wherever needed.

Example: In LocalMart, ProductCard.jsx displays product information. We reuse it to display multiple products.
3. What is the difference between components and pages?
Answer:

Components are reusable parts of the user interface, whereas pages represent complete views or screens of an application.
Components	Pages
Reusable UI elements	Complete application screens
Usually smaller	Usually combine multiple components
Example: Navbar	Example: Home
Example: ProductCard	Example: Products

Example: Our Products page uses multiple ProductCard components to display products.
4. Why do we use Context API?
Answer:

We use React Context API to share data between multiple components without passing props manually through every intermediate component.

This helps us manage shared application state.

Example: In LocalMart, we use CartContext to share cart information and order information between Products, Cart, Checkout and OrderHistory pages.
5. What is the role of main.jsx?
Answer:

main.jsx is the entry point of our React application.

It renders the main App component into the HTML document using React's createRoot() method.

We also use it to wrap our application with providers such as BrowserRouter and CartProvider.