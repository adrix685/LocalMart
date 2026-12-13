
const express = require("express");

const app = express();

app.use(express.json());

const PORT = 5000;

// Temporary product data
const products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        price: 599,
        category: "Clothing"
    },
    {
        id: 2,
        name: "Denim Jeans",
        price: 1299,
        category: "Clothing"
    },
    {
        id: 3,
        name: "Casual Sneakers",
        price: 1499,
        category: "Footwear"
    }
];

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Welcome to LocalMart Backend!");
});

// ABOUT ROUTE
app.get("/about", (req, res) => {
    res.send("This is LocalMart E-commerce Platform.");
});

// TEST API
app.get("/api/test", (req, res) => {
    res.json({
        message: "Welcome to LocalMart API",
        status: "Success",
        project: "LocalMart"
    });
});

// GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.json(products);
});

// GET SINGLE PRODUCT
app.get("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(
        (item) => item && item.id === productId
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});

// GET PRODUCTS BY CATEGORY
app.get("/api/products/category/:category", (req, res) => {
    const category = req.params.category;

    const filteredProducts = products.filter(
        (item) => item && item.category === category
    );

    res.json(filteredProducts);
});

// ADD PRODUCT (POST)
app.post("/api/products", (req, res) => {
    const { name, price, category } = req.body || {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price <= 0 ||
        typeof category !== "string" ||
        !category.trim()
    ) {
        return res.status(400).json({
            message: "Please provide a valid name, price and category."
        });
    }

    const newProduct = {
        id: Math.max(0, ...products.filter(Boolean).map(item => item.id)) + 1,
        name: name.trim(),
        price,
        category: category.trim()
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
});

// UPDATE PRODUCT (PUT)
app.put("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        (item) => item && item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, category } = req.body || {};

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price <= 0 ||
        typeof category !== "string" ||
        !category.trim()
    ) {
        return res.status(400).json({
            message: "Please provide valid product details."
        });
    }

    const updatedProduct = {
        id: productId,
        name: name.trim(),
        price,
        category: category.trim()
    };

    products[productIndex] = updatedProduct;

    res.json({
        message: "Product updated successfully",
        product: updatedProduct
    });
});

// PARTIAL UPDATE (PATCH)
app.patch("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find(
        (item) => item && item.id === productId
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, category } = req.body || {};

    if (
        name !== undefined &&
        (typeof name !== "string" || !name.trim())
    ) {
        return res.status(400).json({
            message: "Invalid product name."
        });
    }

    if (
        price !== undefined &&
        (typeof price !== "number" || !Number.isFinite(price) || price <= 0)
    ) {
        return res.status(400).json({
            message: "Invalid product price."
        });
    }

    if (
        category !== undefined &&
        (typeof category !== "string" || !category.trim())
    ) {
        return res.status(400).json({
            message: "Invalid product category."
        });
    }

    if (name !== undefined) product.name = name.trim();
    if (price !== undefined) product.price = price;
    if (category !== undefined) product.category = category.trim();

    res.json({
        message: "Product updated successfully",
        product
    });
});

// DELETE PRODUCT
app.delete("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const productIndex = products.findIndex(
        (item) => item && item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});





/*


Code	               Purpose
require("express")	 Imports Express
express()	       Creates the application
PORT = 5000	        Defines server port
app.get()	           Creates a GET route
req	                  Contains incoming request information
res	                  Sends a response
app.listen()	         Starts the server



/////////////////////////////////////////////////--------------------------------------------------------------///////////////////////////// 





Understand res.send() vs res.json()

res.send()	                             res.json()
Sends a response	              Sends a JSON response
Can send text, HTML, 
objects, etc.	                    Specifically sends JSON
Useful for simple responses	       Useful for API data


/////////////////////////////////////////////////--------------------------------------------------------------///////////////////////////// 



res.json(products) sends the actual JavaScript data as a JSON response. In our case, products is an array containing three objects.



res.send("products") sends the literal text products, not the product data.


/////////////////////////////////////////////////--------------------------------------------------------------///////////////////////////// 



What is .find()?
.find() is a JavaScript array method.

Its job is to search an array and return the first element that matches a condition.

Simple example:
const numbers = [10, 20, 30, 40];

const result = numbers.find((number) => {
    return number === 30;
});

console.log(result);




/////////////////////////////////////////////////--------------------------------------------------------------///////////////////////////// 


Method	           What it returns
.find()	        First matching element
.filter()	    All matching elements
.map()	        A new array with transformed elements





/////////////////////////////////////////////////--------------------------------------------------------------///////////////////////////// 


req.params.category gets the category from the URL.
.filter() checks every product.
item.category === category checks whether the product belongs to the requested category.
res.json() sends all matching products.


/////////////////////////////////////////////////--------------------------------------------------------------///////////////////////////// 

Code	                  Purpose
app.post()	         Handles POST requests
req.body	        Gets incoming product data
products.push()	    Adds product to our array
res.status(201)	   Indicates successful creation
res.json()	        Sends the response

*/