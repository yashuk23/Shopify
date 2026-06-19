import { useContext, useState, useEffect } from "react";
import AppContext from "../Context/AppContext";
import productModel from "../models/productModel";

const useCartController = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cartImage, setCartImage] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchImagesAndUpdateCart = async () => {
      setIsLoading(true);
      try {
        const response = await productModel.getAll();
        const backendProducts = response.data;
        const backendProductIds = backendProducts.map((product) => product.id);

        const updatedCartItems = cart
          .filter((item) => backendProductIds.includes(item.id))
          .map((item) => {
            const backendProduct = backendProducts.find(
              (product) => product.id === item.id
            );
            return {
              ...backendProduct,
              ...item,
              quantityAvailable: Number(backendProduct.quantity || 0),
              available: backendProduct.available,
            };
          });

        const cartItemsWithImages = await Promise.all(
          updatedCartItems.map(async (item) => {
            try {
              const imageResponse = await productModel.getImage(item.id);
              const imageFile = await convertBlobToFile(
                imageResponse.data,
                imageResponse.data.imageName
              );
              setCartImage(imageFile);
              const imageUrl = URL.createObjectURL(imageResponse.data);
              return { ...item, imageUrl };
            } catch (error) {
              console.error("Error fetching image:", error);
              return { ...item, imageUrl: null };
            }
          })
        );
        setCartItems(cartItemsWithImages);
      } catch (error) {
        console.error("Error fetching product data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (cart.length) {
      fetchImagesAndUpdateCart();
    } else {
      setCartItems([]);
    }
  }, [cart]);

  useEffect(() => {
    const total = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cartItems]);

  const convertBlobToFile = async (blobData, fileName) => {
    return new File([blobData], fileName, { type: blobData.type });
  };

  const handleIncreaseQuantity = (itemId) => {
    const newCartItems = cartItems.map((item) => {
      if (item.id === itemId) {
        const availableStock = Number(item.quantityAvailable || 0);
        if (item.quantity < availableStock) {
          return { ...item, quantity: item.quantity + 1 };
        }
        alert("Cannot add more than available stock");
      }
      return item;
    });
    setCartItems(newCartItems);
  };

  const handleDecreaseQuantity = (itemId) => {
    const newCartItems = cartItems.map((item) =>
      item.id === itemId
        ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
        : item
    );
    setCartItems(newCartItems);
  };

  const handleRemoveFromCart = (itemId) => {
    removeFromCart(itemId);
    const newCartItems = cartItems.filter((item) => item.id !== itemId);
    setCartItems(newCartItems);
  };

  const handleCheckout = async () => {
    try {
      for (const item of cartItems) {
        const updatedStockQuantity = item.quantityAvailable - item.quantity;
        const { imageUrl, imageName, imageData, imageType, quantity, ...rest } =
          item;

        const updatedProductData = {
          ...rest,
          quantity: updatedStockQuantity,
          available: updatedStockQuantity > 0,
        };

        const cartProduct = new FormData();
        cartProduct.append("imageFile", cartImage);
        cartProduct.append(
          "product",
          new Blob([JSON.stringify(updatedProductData)], {
            type: "application/json",
          })
        );

        await productModel.update(item.id, cartProduct);
      }
      clearCart();
      setCartItems([]);
      setShowModal(false);
    } catch (error) {
      console.log("error during checkout", error);
    }
  };

  return {
    cartItems,
    totalPrice,
    showModal,
    isLoading,
    setShowModal,
    handleIncreaseQuantity,
    handleDecreaseQuantity,
    handleRemoveFromCart,
    handleCheckout,
  };
};

export default useCartController;
