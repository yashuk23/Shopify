import { useContext, useEffect, useState } from "react";
import AppContext from "../Context/AppContext";
import productModel from "../models/productModel";

const useHomeController = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false);
  const [isLoadingImages, setIsLoadingImages] = useState(false);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    if (data && data.length > 0) {
      const fetchImagesAndUpdateProducts = async () => {
        setIsLoadingImages(true);
        try {
          const updatedProducts = await Promise.all(
            data.map(async (product) => {
              try {
                const response = await productModel.getImage(product.id);
                const imageUrl = URL.createObjectURL(response.data);
                return { ...product, imageUrl };
              } catch (error) {
                console.error(
                  "Error fetching image for product ID:",
                  product.id,
                  error
                );
                return { ...product, imageUrl: null };
              }
            })
          );
          setProducts(updatedProducts);
        } finally {
          setIsLoadingImages(false);
        }
      };

      fetchImagesAndUpdateProducts();
    } else {
      setProducts([]);
    }
  }, [data]);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  return {
    filteredProducts,
    isError,
    isLoadingImages,
    addToCart,
    selectedCategory,
  };
};

export default useHomeController;
