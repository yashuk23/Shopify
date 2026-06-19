import { useState, useEffect } from "react";
import productModel from "../models/productModel";
import { CATEGORIES, THEME_STORAGE_KEY } from "../models/constants";

const useNavbarController = ({ onSelectCategory }) => {
  const getInitialTheme = () => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "dark-theme") return "dark";
    return "light";
  };

  const [selectedCategory, setSelectedCategory] = useState("");
  const [theme, setTheme] = useState(getInitialTheme);
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      document.body.className = "dark-theme";
    } else {
      root.classList.remove("dark");
      document.body.className = "light-theme";
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const handleChange = async (value) => {
    setInput(value);
    if (value.length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await productModel.search(value);
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    onSelectCategory(category);
    setMobileMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return {
    categories: CATEGORIES,
    selectedCategory,
    theme,
    input,
    searchResults,
    noResults,
    showSearchResults,
    mobileMenuOpen,
    setMobileMenuOpen,
    handleChange,
    handleCategorySelect,
    toggleTheme,
    setShowSearchResults,
  };
};

export default useNavbarController;
