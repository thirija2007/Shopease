# Shopease – E-Commerce Website Development Plan

## 1. Project Overview

Shopease is a frontend e-commerce web application developed using React.js. It helps users explore different products, search for items, view product information, add products to their cart and manage their shopping activities.

The main aim is to create a simple, attractive and responsive online shopping platform.

## 2. Pages and Main Features

### 1. Home Page
- Display the website logo and navigation bar.
- Show a welcome banner.
- Display popular product categories.
- Highlight featured products.
- Include a Shop Now option.
- Provide a footer with useful links.

### 2. Product List Page
- Display available products.
- Search products by name.
- Filter products by category.
- Sort products based on price.
- Show product images, names and prices.
- Provide an option to view product details.

### 3. Product Details Page
- Display the selected product image.
- Show product name, price and description.
- Display product ratings.
- Allow users to select product quantity.
- Include an Add to Cart button.
- Provide an option to add products to the wishlist.

### 4. Shopping Cart Page
- Display selected products.
- Show product images and prices.
- Increase or decrease product quantity.
- Remove unwanted products.
- Calculate the total amount.
- Provide a checkout option.

### 5. Wishlist Page
- Display favourite products.
- Allow users to add products to the wishlist.
- Remove products from the wishlist.
- Provide an option to move products to the cart.

### 6. Checkout Page
- Collect customer details.
- Provide delivery address fields.
- Display selected products.
- Show the final order amount.
- Include a Place Order button.
- Validate required information.

### 7. Login and Registration Page
- Provide email and password fields.
- Allow new users to create an account.
- Provide login and logout options.
- Validate user input fields.

### 8. Order History Page
- Display previously placed orders.
- Show order details and total amount.
- Display order status.

## 3. Reusable UI Components

The following reusable components will be created:

- **Navbar** – Provides navigation between pages.
- **Footer** – Displays website information.
- **ProductCard** – Shows product image, name and price.
- **SearchBar** – Helps users find products.
- **CategoryFilter** – Filters products by category.
- **Button** – Provides reusable action buttons.
- **CartItem** – Displays products in the cart.
- **QuantitySelector** – Updates product quantity.
- **InputField** – Used for customer form details.

## 4. Navigation and User Flow

1. Users open the Shopease Home Page.
2. They explore the available product categories.
3. They navigate to the Product List Page.
4. They search or filter products.
5. They select a product to view its details.
6. They add products to the cart or wishlist.
7. They review their selected products.
8. They proceed to the Checkout Page.
9. They enter delivery details and place an order.
10. They can view their previous orders in Order History.

The navigation bar will help users move easily between different pages.

## 5. Functional Requirements and Form Validations

### Functional Requirements

- Display products with images and details.
- Navigate between application pages.
- Search and filter available products.
- Add and remove products from the cart.
- Manage wishlist items.
- Update product quantities.
- Calculate the total price automatically.
- Collect customer details during checkout.
- Display order information.

### Form Validations

- Name field should not be empty.
- Email must have a valid format.
- Password must meet basic requirements.
- Phone number must contain valid digits.
- Delivery address is required.
- Required fields must be completed before checkout.

## 6. Suggested Project Folder Structure

```text
shopease/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryFilter.jsx
│   │   └── CartItem.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   └── OrderHistory.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── README.md
└── plan.md
```

## 7. Technologies Required

- **HTML5** – Creates the basic webpage structure.
- **CSS3** – Provides styling and responsive design.
- **JavaScript** – Handles website functionality.
- **React.js** – Builds reusable UI components.
- **Vite** – Provides project setup and development server.
- **React Router DOM** – Handles page navigation.
- **VS Code** – Used for writing and editing code.
- **Git and GitHub** – Used for version control and project hosting.

## 8. Development and Testing Order

### Development Order

1. Create the React project using Vite.
2. Set up the required folders and files.
3. Build the Navbar and Footer components.
4. Develop the Home Page.
5. Create the Product List and Product Details pages.
6. Implement product search and filtering.
7. Develop Cart and Wishlist pages.
8. Create the Login and Registration pages.
9. Develop the Checkout and Order History pages.
10. Connect all pages using React Router DOM.
11. Add the required functionality and styling.

### Testing Order

1. Check whether all pages load correctly.
2. Test navigation between pages.
3. Check product search and category filters.
4. Test Add to Cart and Wishlist features.
5. Verify quantity updates and price calculations.
6. Test checkout form validations.
7. Check login and registration forms.
8. Test the website on different screen sizes.

## 9. Expected Outcome

The expected result is a responsive and user-friendly online shopping website with product browsing, search, cart, wishlist and checkout features.

Shopease will provide an organised shopping experience through simple navigation and an attractive interface.
