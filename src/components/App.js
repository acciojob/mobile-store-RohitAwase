import React, {useState} from "react";
import "./../styles/App.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import Products from "./Products";
import Admin from "./Admin";
import ProductDetails from "./ProductDetails";

const initialProducts = [
  {
    id: 1,
    name: "iPhone 14",
    price: 69999,
    description: "Apple iPhone 14 with 128GB storage and advanced camera.",
    image: "https://m.media-amazon.com/images/I/61bK6PMOC3L.jpg",
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 74999,
    description:
      "Samsung Galaxy S23 with powerful performance and AMOLED display.",
    image: "https://m.media-amazon.com/images/I/61RZDb2mQxL.jpg",
  },
  {
    id: 3,
    name: "OnePlus 11",
    price: 56999,
    description: "OnePlus 11 with fast charging and a high-quality camera.",
    image: "https://m.media-amazon.com/images/I/61amb0CfMGL.jpg",
  },
  {
    id: 4,
    name: "Google Pixel 7",
    price: 59999,
    description:
      "Google Pixel 7 with an excellent camera and clean Android experience.",
    image: "https://m.media-amazon.com/images/I/61-PblYntsL.jpg",
  },
  {
    id: 5,
    name: "Xiaomi 13 Pro",
    price: 79999,
    description: "Xiaomi 13 Pro with premium performance and Leica camera.",
    image: "https://m.media-amazon.com/images/I/51y7l6q3mJL.jpg",
  },
  {
    id: 6,
    name: "Realme GT Neo",
    price: 32999,
    description: "Realme GT Neo with fast performance and long battery life.",
    image: "https://m.media-amazon.com/images/I/71p5sK8Q3CL.jpg",
  },
  {
    id: 7,
    name: "Vivo V27",
    price: 32999,
    description: "Vivo V27 with a stylish design and portrait photography.",
    image: "https://m.media-amazon.com/images/I/61g1pqSjAhL.jpg",
  },
  {
    id: 8,
    name: "OPPO Reno 8",
    price: 28999,
    description: "OPPO Reno 8 with an AMOLED display and fast charging.",
    image: "https://m.media-amazon.com/images/I/61f1YfTkTDL.jpg",
  },
];

const App = () => {
  const [products, setProducts] = useState(initialProducts);

  // Add a new product
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  // Update an existing product
  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    );
  };

  // Delete a product
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <div>
      <BrowserRouter>
        <nav className="navbar">
          <Link to="/" className="logo">
            Mobile Store
          </Link>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/admin">Admin Panel</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Products products={products} />}>
            <Route
              path="/:id"
              element={
                <ProductDetails
                  products={products}
                  updateProduct={updateProduct}
                  deleteProduct={deleteProduct}
                />
              }
            />
          </Route>
          <Route
            path="/admin"
            element={
              <Admin
                products={products}
                addProduct={addProduct}
                updateProduct={updateProduct}
                deleteProduct={deleteProduct}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
