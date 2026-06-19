const CART_STORAGE_KEY = "cart";

const cartModel = {
  getCart: () => {
    try {
      return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveCart: (cart) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  },

  addItem: (cart, product) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    if (existingIndex !== -1) {
      return cart.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
    return [
      ...cart,
      {
        ...product,
        quantityAvailable: Number(product.quantity || 0),
        quantity: 1,
      },
    ];
  },

  removeItem: (cart, productId) =>
    cart.filter((item) => item.id !== productId),

  clearCart: () => [],
};

export default cartModel;
