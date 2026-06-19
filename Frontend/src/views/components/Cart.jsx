import useCartController from "../../controllers/useCartController";
import CheckoutPopup from "./CheckoutPopup";
import EmptyState from "../ui/EmptyState";
import { ProductGridSkeleton } from "../ui/SkeletonCard";

const Cart = () => {
  const {
    cartItems,
    totalPrice,
    showModal,
    isLoading,
    setShowModal,
    handleIncreaseQuantity,
    handleDecreaseQuantity,
    handleRemoveFromCart,
    handleCheckout,
  } = useCartController();

  return (
    <div className="page-container">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 animate-slide-up">
          <h1 className="text-2xl font-bold tracking-tight text-content">
            Shopping Bag
          </h1>
          <p className="mt-1 text-sm text-content-muted">
            Review your items before checkout.
          </p>
        </div>

        <div className="card-surface overflow-hidden animate-slide-up">
          <div className="border-b border-surface-border px-6 py-5">
            <p className="text-sm text-content-muted">
              {cartItems.length}{" "}
              {cartItems.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>

          {isLoading ? (
            <div className="p-6">
              <ProductGridSkeleton count={2} />
            </div>
          ) : cartItems.length === 0 ? (
            <EmptyState
              icon={<i className="bi bi-bag" />}
              title="Your cart is empty"
              description="Browse our catalog and add products to get started."
              action={
                <a href="/" className="btn-primary">
                  <i className="bi bi-shop" />
                  Browse Products
                </a>
              }
            />
          ) : (
            <>
              <ul className="divide-y divide-surface-border">
                {cartItems.map((item) => (
                  <li key={item.id} className="px-6 py-5 transition-colors duration-300 hover:bg-surface-secondary/30">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-premium-lg border border-surface-border bg-surface-secondary">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <i className="bi bi-image text-content-muted/40" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-content-muted">
                            {item.brand}
                          </p>
                          <p className="truncate font-semibold text-content">
                            {item.name}
                          </p>
                          <p className="mt-1 text-sm text-content-muted">
                            ${item.price} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="flex items-center gap-1 rounded-premium-lg border border-surface-border bg-surface-secondary p-1">
                          <button
                            type="button"
                            className="flex h-8 w-8 items-center justify-center rounded-premium text-content-muted transition-all duration-300 hover:bg-surface-card hover:text-accent"
                            onClick={() => handleDecreaseQuantity(item.id)}
                            aria-label="Decrease quantity"
                          >
                            <i className="bi bi-dash" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-content">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="flex h-8 w-8 items-center justify-center rounded-premium text-content-muted transition-all duration-300 hover:bg-surface-card hover:text-accent"
                            onClick={() => handleIncreaseQuantity(item.id)}
                            aria-label="Increase quantity"
                          >
                            <i className="bi bi-plus" />
                          </button>
                        </div>

                        <div className="min-w-[80px] text-right">
                          <span className="text-lg font-bold text-content">
                            ${item.price * item.quantity}
                          </span>
                        </div>

                        <button
                          type="button"
                          className="flex h-9 w-9 items-center justify-center rounded-premium text-content-muted transition-all duration-300 hover:bg-status-error/10 hover:text-status-error"
                          onClick={() => handleRemoveFromCart(item.id)}
                          aria-label="Remove item"
                        >
                          <i className="bi bi-trash3" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-surface-border bg-surface-secondary/40 px-6 py-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-content-muted">
                    Order Total
                  </span>
                  <span className="text-2xl font-bold tracking-tight text-content">
                    ${totalPrice}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-primary w-full"
                  onClick={() => setShowModal(true)}
                >
                  <i className="bi bi-credit-card" />
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cartItems}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </div>
  );
};

export default Cart;
