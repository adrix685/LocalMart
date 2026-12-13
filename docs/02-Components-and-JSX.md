# Lesson 2: React Components and JSX

## 1. What is a React Component?

A React component is an independent, reusable piece of UI (User Interface).

Components help us divide a website into smaller parts instead of writing the entire application in one file.

### Examples in LocalMart

- Navbar component
- ProductCard component
- Footer component
- SearchBar component

## 2. Creating a React Component

Create a file named `Welcome.jsx` inside `src/components/`.

```jsx
function Welcome() {
    return (
        <h1>Welcome to LocalMart!</h1>
    );
}

export default Welcome;
```

### Explanation

- `function Welcome()` – creates a React component.
- `return` – returns the UI.
- `export default Welcome` – allows other files to import this component.

**Important:** React component names should start with a capital letter.

## 3. What is JSX?

JSX stands for JavaScript XML.

It is a syntax extension for JavaScript that allows us to write HTML-like markup inside JavaScript code.

### Example

```jsx
function App() {
    return (
        <div>
            <h1>Hello LocalMart!</h1>
            <p>Welcome to our store.</p>
        </div>
    );
}
```

Here, JSX allows us to write HTML-like elements inside the JavaScript function.

## 4. Importing and Using Components

We can use a component inside another component.

### Example

Inside `App.jsx`:

```jsx
import Welcome from "./components/Welcome";

function App() {
    return (
        <div>
            <Welcome />
        </div>
    );
}

export default App;
```

### Explanation

- `import Welcome` – imports the component.
- `./components/Welcome` – specifies its file location.
- `<Welcome />` – displays the Welcome component.

## 5. Reusability of Components

One of the important benefits of React components is reusability.

We can create a component once and use it multiple times.

### Example

```jsx
function ProductCard() {
    return (
        <div>
            <h2>Classic T-Shirt</h2>
            <p>Price: ₹599</p>
        </div>
    );
}

export default ProductCard;
```

We can use this component multiple times:

```jsx
function Products() {
    return (
        <div>
            <ProductCard />
            <ProductCard />
            <ProductCard />
        </div>
    );
}
```

Each instance displays the same UI. Later, we can use Props to display different product information.

## 6. Why do we use Components?

1. Code reusability.
2. Better project organisation.
3. Easy maintenance.
4. Easier debugging.
5. Separation of responsibilities.

## 7. LocalMart Implementation

In LocalMart:

- `Navbar.jsx` – displays website navigation.
- `ProductCard.jsx` – displays individual product information.
- `Products.jsx` – displays multiple ProductCard components.

## 8. Important Interview Questions

1. What is a React component?
2. What is JSX?
3. What is the difference between HTML and JSX?
4. Why should component names start with capital letters?
5. What is the purpose of export and import?
6. What is component reusability?
7. Why do we use separate component files?

## 9. Practical Tasks

- [ ] Create a Welcome component.
- [ ] Import it into App.jsx.
- [ ] Create a Greeting component.
- [ ] Create a ProductCard component.
- [ ] Reuse ProductCard multiple times.
- [ ] Explain the code without looking at notes.

## 10. Hackathon Preparation

**Goal:** Be able to create a React component, export it, import it into another file and reuse it without internet.


2. How do we create a React component?
Let's create a simple component.

Create a file:

src/components/Welcome.jsx

Write:
function Welcome() {
    return (
        <h1>Welcome to LocalMart!</h1>
    );
}

export default Welcome;


Now let's understand every line.

Line 1:
function Welcome() {


Here, we are creating a JavaScript function called Welcome.

Why a function?

Because a React function component is a JavaScript function that returns UI.

Line 2:
return (
    <h1>Welcome to LocalMart!</h1>
);


The return statement tells the function what UI it should display.

Here, the component returns an h1 heading.

Line 3:
export default Welcome;


This makes the component available to other files.

Without exporting it, another file cannot import it using a normal ES module import.
Important rules
1. Component names should start with a capital letter.
2. A component should return valid JSX.
3. A component can be used inside another component.
4. A component file commonly uses the .jsx extension when it contains JSX.
Why capital letters?

React treats lowercase JSX tags as built-in HTML elements.

For example:
<h1>Hello</h1>


React understands h1 as an HTML element.

But:
<Welcome />


React understands Welcome as your custom component.

If you write <welcome />, React will treat it like a lowercase HTML tag, not your custom component.

3. What exactly is JSX?
JSX stands for JavaScript XML.

It is a syntax extension that allows us to write HTML-like markup inside JavaScript.

For example:
function App() {
    return (
        <div>
            <h1>LocalMart</h1>
            <p>Welcome to our online store.</p>
        </div>
    );
}


This looks like HTML, but we are writing it inside a JavaScript function.

That is JSX.
Why do we use JSX?
Without JSX, we could create elements using JavaScript's React.createElement().

For example:
const heading = React.createElement(
    "h1",
    null,
    "Welcome to LocalMart!"
);


With JSX, the same UI is easier to read:
const heading = <h1>Welcome to LocalMart!</h1>;


JSX makes React code more readable and easier to maintain.

One important thing: browsers do not directly understand JSX. Tools such as Vite's build pipeline transform JSX into JavaScript that the browser can execute.
4. Important JSX rules
These rules are particularly important for hackathon coding.

Rule 1: JSX must have one parent element

Incorrect:
function App() {
    return (
        <h1>LocalMart</h1>
        <p>Welcome!</p>
    );
}


Why is this incorrect?

Because the component is returning two separate top-level elements.

Correct:
function App() {
    return (
        <div>
            <h1>LocalMart</h1>
            <p>Welcome!</p>
        </div>
    );
}


Now both elements are inside one parent div.

Rule 2: Close every element

HTML sometimes allows you to omit certain closing tags, but JSX requires properly closed elements.

Incorrect:
<img src="product.jpg">


Correct:
<img src="product.jpg" />


Rule 3: Use className instead of class

In HTML:
<div class="product-card"></div>


In JSX:
<div className="product-card"></div>


Why?

React uses className as the JSX property for assigning CSS classes.

Rule 4: Use curly braces for JavaScript expressions

Suppose we have:
function Welcome() {
    const name = "Adri";

    return (
        <h1>Welcome, {name}!</h1>
    );
}


Output:
Welcome, Adri!
Example of a JavaScript variable displayed through JSX.
The curly braces {} allow us to use JavaScript expressions inside JSX.

Another example:
function Product() {
    const price = 599;

    return (
        <p>Price: ₹{price}</p>
    );
}


Output: Price: ₹599

You can use expressions, too:
<p>Total: ₹{500 + 99}</p>


Output: Total: ₹599

Remember: Curly braces let you insert JavaScript expressions into JSX. They do not allow arbitrary statements such as if or for directly inside JSX.

5. How do we import and use a component?
We have created Welcome.jsx.

But creating a component does not automatically display it on the website.

We must import and use it.

Suppose our structure is:
src/
├── components/
│   └── Welcome.jsx
│
└── App.jsx


Inside App.jsx:
import Welcome from "./components/Welcome";

function App() {
    return (
        <div>
            <Welcome />
        </div>
    );
}

export default App;


Let's understand the process.
Step 1: Create the component
function Welcome() {
    return <h1>Welcome!</h1>;
}

export default Welcome;



Step 2: Import the component
import Welcome from "./components/Welcome";



Step 3: Use the component
<Welcome />



Step 4: React displays its UI
Welcome!

Notice that we use <Welcome /> just like an HTML element.

This is how React lets us combine multiple components to build a website.
6. What is component reusability?
This is one of the most important concepts in React.

Let's use your LocalMart project.

Imagine you have 20 products.

Each product card needs to display:
- Product image
- Product name
- Price
- Add to Cart button
You could write the same HTML 20 times.

But that is not a good approach.

Instead, create one reusable ProductCard component.
function ProductCard() {
    return (
        <div className="product-card">
            <h2>Classic T-Shirt</h2>
            <p>Price: ₹599</p>
            <button>Add to Cart</button>
        </div>
    );
}

export default ProductCard;


Now use it multiple times:
import ProductCard from "./components/ProductCard";

function Products() {
    return (
        <div>
            <ProductCard />
            <ProductCard />
            <ProductCard />
        </div>
    );
}

export default Products;


You will get three product cards.

But notice something: all three cards show the same product information.

How do we display different product names and prices using the same component?

That is where Props come in. We'll learn it in our next lesson.
7. What is the difference between HTML and JSX?
HTML	JSX
Uses class	Uses className
Some tags can be left unclosed	Elements must be properly closed
Does not directly support JavaScript expressions in markup	Uses {} for JavaScript expressions
Written as markup	Written inside JavaScript
Browser understands HTML	JSX is transformed into JavaScript

8. What are Fragments in React?
Earlier, we learned that JSX needs one parent element.

We used a div:
function App() {
    return (
        <div>
            <h1>LocalMart</h1>
            <p>Welcome!</p>
        </div>
    );
}


But sometimes we don't want an unnecessary div in our HTML structure.

React provides Fragments for this.
function App() {
    return (
        <>
            <h1>LocalMart</h1>
            <p>Welcome!</p>
        </>
    );
}


<> and </> are shorthand syntax for a React Fragment.

A Fragment groups multiple elements without adding an extra HTML element to the page.

This is useful when keeping your HTML structure clean.

9. How components work in your LocalMart project
Let's connect everything to your actual project.
App.jsx
│
├── Navbar.jsx
│
├── Home.jsx
│
├── Products.jsx
│   └── ProductCard.jsx
│
├── Cart.jsx
│
├── Checkout.jsx
│
└── OrderHistory.jsx


Here is what happens:
1. App.jsx manages the main application structure and routes.
2. Navbar.jsx displays navigation.
3. Products.jsx displays the product listing.
4. ProductCard.jsx displays an individual product.
5. Cart.jsx displays products added to the cart.
6. Checkout.jsx collects customer information.
Each component has its own responsibility.

This is called separation of concerns.

It means we divide our application into parts, where each part handles a particular responsibility.

This makes applications easier to understand, maintain and expand.

10. Test your understanding
Before moving to Props, let's check whether you understand the concepts.
Lesson 2 knowledge check
0/5 answered

1. What is a React component?

A CSS file

A reusable piece of UI

A database

A browser



2. Why should component names start with capital letters?

To make CSS work

React recognises custom components by their capitalised names

To make JavaScript faster

It is an HTML rule



3. What does export default do?

Deletes a component

Adds CSS

Makes a component available for importing

Runs the browser



4. What does className do in JSX?

Assigns a CSS class

Creates a JavaScript variable

Imports a component

Creates a route



5. Why do we use curly braces in JSX?

To write CSS

To insert JavaScript expressions

To create components only

To close HTML elements


Check my answers
11. Practical coding task — do it without copying
Now open VS Code and go to your LocalMart project.

Create this file:

src/components/Greeting.jsx

Your task:
1. Create a function component named Greeting.
2. Return an h1 element.
3. Display Hello, Welcome to LocalMart!.
4. Export the component.
5. Import it into App.jsx.
6. Display it inside your application.