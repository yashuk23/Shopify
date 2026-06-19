import productModel from "../models/productModel";
import cartModel from "../models/cartModel";
import { useState, useEffect, createContext } from "react";

const AppContext = createContext({
  data: [],
  isError: "",
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  refreshData: () => {},
  clearCart: () => {},
});

export const AppProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState("");
  const [cart, setCart] = useState(cartModel.getCart());

  const addToCart = (product) => {
    const updatedCart = cartModel.addItem(cart, product);
    setCart(updatedCart);
    cartModel.saveCart(updatedCart);
  };

  const removeFromCart = (productId) => {
    const updatedCart = cartModel.removeItem(cart, productId);
    setCart(updatedCart);
    cartModel.saveCart(updatedCart);
  };

  const refreshData = async () => {
    try {
      const response = await productModel.getAll();
      setData(response.data);
    } catch (error) {
      setIsError(error.message);
    }
  };

  const clearCart = () => {
    setCart(cartModel.clearCart());
    cartModel.saveCart([]);
  };

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    cartModel.saveCart(cart);
  }, [cart]);

  return (
    <AppContext.Provider
      value={{
        data,
        isError,
        cart,
        addToCart,
        removeFromCart,
        refreshData,
        clearCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
