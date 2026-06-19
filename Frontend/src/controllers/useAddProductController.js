import { useState } from "react";
import productModel from "../models/productModel";

const INITIAL_PRODUCT = {
  name: "",
  brand: "",
  desc: "",
  price: "",
  category: "",
  quantity: "",
  releaseDate: "",
  available: false,
};

const useAddProductController = () => {
  const [product, setProduct] = useState(INITIAL_PRODUCT);
  const [image, setImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleAvailableChange = (e) => {
    setProduct({ ...product, available: e.target.checked });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("imageFile", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    try {
      const response = await productModel.create(formData);
      console.log("Product added successfully:", response.data);
      alert("Product added successfully");
      setProduct(INITIAL_PRODUCT);
      setImage(null);
    } catch (error) {
      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);
      console.log("Headers:", error.response?.headers);
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    product,
    image,
    isSubmitting,
    handleInputChange,
    handleImageChange,
    handleAvailableChange,
    submitHandler,
  };
};

export default useAddProductController;
