import Modal from "../ui/Modal";

const CheckoutPopup = ({
  show,
  handleClose,
  cartItems,
  totalPrice,
  handleCheckout,
}) => {
  return (
    <Modal
      show={show}
      onClose={handleClose}
      title="Checkout"
      footer={
        <>
          <button type="button" className="btn-secondary" onClick={handleClose}>
            Close
          </button>
          <button type="button" className="btn-primary" onClick={handleCheckout}>
            <i className="bi bi-check-circle" />
            Confirm Purchase
          </button>
        </>
      }
    >
      <div className="space-y-3">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-premium-lg border border-surface-border p-3.5"
          >
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-premium bg-surface-secondary">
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
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-content">{item.name}</p>
              <p className="text-sm text-content-muted">
                Qty: {item.quantity} &middot; ${item.price * item.quantity}
              </p>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-premium-lg border border-accent/20 bg-accent/10 px-5 py-4">
          <span className="font-semibold text-content">Total</span>
          <span className="text-xl font-bold text-accent">${totalPrice}</span>
        </div>
      </div>
    </Modal>
  );
};

export default CheckoutPopup;
