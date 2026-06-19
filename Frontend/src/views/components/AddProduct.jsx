import useAddProductController from "../../controllers/useAddProductController";
import { CATEGORIES } from "../../models/constants";

const AddProduct = () => {
  const {
    product,
    isSubmitting,
    handleInputChange,
    handleImageChange,
    handleAvailableChange,
    submitHandler,
  } = useAddProductController();

  const fields = [
    { label: "Name", name: "name", type: "text", placeholder: "Product Name", col: "sm:col-span-1" },
    { label: "Brand", name: "brand", type: "text", placeholder: "Enter your Brand", col: "sm:col-span-1" },
    { label: "Description", name: "desc", type: "text", placeholder: "Add product description", col: "sm:col-span-2", full: true },
    { label: "Price", name: "price", type: "number", placeholder: "Eg: $1000", col: "sm:col-span-1" },
    { label: "Stock Quantity", name: "quantity", type: "number", placeholder: "Stock Remaining", col: "sm:col-span-1" },
    { label: "Release Date", name: "releaseDate", type: "date", placeholder: "", col: "sm:col-span-1" },
  ];

  return (
    <div className="page-container">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center animate-slide-up">
          <h1 className="text-2xl font-bold tracking-tight text-content sm:text-3xl">
            Add New Product
          </h1>
          <p className="mt-2 text-sm text-content-muted">
            Fill in the details below to add a product to your catalog.
          </p>
        </div>

        <form
          className="card-surface p-6 sm:p-8 animate-slide-up"
          onSubmit={submitHandler}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <label
                key={field.name}
                className={`block ${field.full ? "sm:col-span-2" : field.col}`}
              >
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-content-muted">
                  {field.label}
                </span>
                <input
                  type={field.type}
                  name={field.name}
                  className="input-field"
                  placeholder={field.placeholder}
                  value={product[field.name]}
                  onChange={handleInputChange}
                />
              </label>
            ))}

            <label className="block sm:col-span-1">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-content-muted">
                Category
              </span>
              <select
                className="input-field"
                value={product.category}
                onChange={handleInputChange}
                name="category"
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="block sm:col-span-1">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-content-muted">
                Image
              </span>
              <input
                className="input-field file:mr-3 file:rounded-premium file:border-0 file:bg-accent/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-accent hover:file:bg-accent/20"
                type="file"
                onChange={handleImageChange}
              />
            </label>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-3 rounded-premium-lg border border-surface-border bg-surface-secondary/50 px-4 py-3.5">
                <input
                  type="checkbox"
                  name="available"
                  checked={product.available}
                  onChange={handleAvailableChange}
                  className="h-4 w-4 rounded border-surface-border text-accent focus:ring-accent/30"
                />
                <span className="text-sm font-medium text-content">
                  Product Available
                </span>
              </label>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              className="btn-primary min-w-[160px]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Submitting...
                </>
              ) : (
                <>
                  <i className="bi bi-plus-circle" />
                  Submit
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
