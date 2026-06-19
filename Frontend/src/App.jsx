import React, { useState } from "react";
import Navbar from "./views/components/Navbar";
import Home from "./views/components/Home";
import Cart from "./views/components/Cart";
import AddProduct from "./views/components/AddProduct";
import Product from "./views/components/Product";
import Footer from "./views/components/Footer";
import PageTransition from "./views/ui/PageTransition";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./Context/AppContext";

const AppRoutes = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const location = useLocation();

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    console.log("Selected category:", category);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        onSelectCategory={handleCategorySelect}
        selectedCategory={selectedCategory}
      />
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <Home
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
              />
            }
          />
          <Route path="/add_product" element={<AddProduct />} />
          <Route path="/product" element={<Product />} />
          <Route path="product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </PageTransition>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
