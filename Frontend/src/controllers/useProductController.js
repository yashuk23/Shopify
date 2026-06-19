import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import AppContext from "../Context/AppContext";
import productModel from "../models/productModel";

const useProductController = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, refreshData } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const response = await productModel.getById(id);
        setProduct(response.data);
        if (response.data.imageName) {
          try {
            const imageResponse = await productModel.getImage(id);
            setImageUrl(URL.createObjectURL(imageResponse.data));
          } catch (error) {
            console.error("Error fetching image:", error);
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const deleteProduct = async () => {
    const shouldDelete = window.confirm(
      `Delete ${product.name}? This cannot be undone.`
    );
    if (!shouldDelete) return;

    try {
      await productModel.delete(id);
      removeFromCart(Number(id));
      alert("Product deleted successfully");
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Unable to delete product");
    }
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleUpdateProduct = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    if (imageFile) {
      formData.append("imageFile", imageFile);
    }
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    try {
      const response = await productModel.update(id, formData);
      setProduct(response.data);
      if (imageFile) {
        setImageUrl(URL.createObjectURL(imageFile));
      }
      setImageFile(null);
      setIsEditing(false);
      refreshData();
      alert("Product updated successfully");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Unable to update product");
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart");
  };

  const stockQuantity = product ? Number(product.quantity || 0) : 0;
  const isAvailable = product?.available && stockQuantity > 0;
  const releaseDateValue = product?.releaseDate || product?.releseDate || "";
  const releaseDate = releaseDateValue
    ? new Date(releaseDateValue).toLocaleDateString()
    : "Not listed";

  return {
    product,
    imageUrl,
    imageFile,
    isEditing,
    isLoading,
    isAvailable,
    stockQuantity,
    releaseDate,
    releaseDateValue,
    navigate,
    setIsEditing,
    setImageFile,
    deleteProduct,
    handleInputChange,
    handleUpdateProduct,
    handleAddToCart,
  };
};

export default useProductController;
