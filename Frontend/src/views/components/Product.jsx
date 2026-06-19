import useProductController from "../../controllers/useProductController";
import Badge from "../ui/Badge";
import { ProductDetailSkeleton } from "../ui/SkeletonCard";

const Product = () => {
  const {
    product,
    imageUrl,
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
  } = useProductController();

  if (isLoading || !product) {
    return (
      <div className="page-container animate-fade-in">
        <ProductDetailSkeleton />
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="btn-secondary !py-2 text-sm"
        >
          <i className="bi bi-arrow-left" />
          Back to products
        </button>
        <span className="text-xs font-semibold uppercase tracking-widest text-content-muted">
          Product details
        </span>
      </div>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="card-surface overflow-hidden p-6 lg:p-8">
          <div className="mb-5">
            <Badge variant={isAvailable ? "success" : "error"}>
              {isAvailable ? "In Stock" : "Out of Stock"}
            </Badge>
          </div>
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-premium-lg bg-surface-secondary">
            <div className="absolute inset-0 bg-gradient-to-t from-accent/5 via-transparent to-transparent" />
            {imageUrl ? (
              <img
                className="relative z-10 max-h-[420px] w-full object-contain p-8 transition-transform duration-700 hover:scale-[1.03]"
                src={imageUrl}
                alt={product.imageName || product.name}
              />
            ) : (
              <i className="bi bi-image text-6xl text-content-muted/30" />
            )}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-surface-border pt-5">
            <span className="text-sm font-medium text-content-muted">
              {product.brand}
            </span>
            <strong className="text-sm font-semibold text-accent-sage">
              {product.category}
            </strong>
          </div>
        </div>

        <div className="card-surface p-6 lg:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Badge variant="accent">{product.category}</Badge>
            <div className="flex gap-2">
              <button
                type="button"
                className="btn-secondary !px-4 !py-2 text-sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel" : "Update"}
              </button>
              <button
                type="button"
                className="btn-danger !px-4 !py-2 text-sm"
                onClick={deleteProduct}
              >
                Delete
              </button>
            </div>
          </div>

          <div className="border-b border-surface-border pb-6">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-content sm:text-4xl">
              {product.name}
            </h1>
            <h5 className="mt-2 text-xs font-semibold uppercase tracking-widest text-content-muted">
              {product.brand}
            </h5>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-content-muted">
            {product.desc}
          </p>

          <div className="mt-7 flex flex-col gap-4 rounded-premium-lg border border-surface-border bg-surface-secondary/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-content-muted">
                Current Price
              </span>
              <strong className="mt-1 block text-3xl font-bold tracking-tight text-content">
                ${product.price}
              </strong>
            </div>
            <button
              type="button"
              className="btn-primary min-h-[52px] min-w-[180px]"
              onClick={handleAddToCart}
              disabled={!isAvailable}
            >
              <i className="bi bi-bag-plus" />
              {isAvailable ? "Add to Cart" : "Out of Stock"}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: "Stock Available", value: stockQuantity },
              { label: "Listed On", value: releaseDate },
              {
                label: "Status",
                value: isAvailable ? "Ready to sell" : "Unavailable",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-premium border border-surface-border bg-surface-card p-4"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-content-muted">
                  {stat.label}
                </span>
                <strong className="mt-1.5 block text-sm font-semibold text-content">
                  {stat.value}
                </strong>
              </div>
            ))}
          </div>

          {isEditing && (
            <form
              className="mt-7 rounded-premium-lg border border-surface-border bg-surface-secondary/40 p-6"
              onSubmit={handleUpdateProduct}
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm font-semibold text-content">
                  Edit product
                </strong>
                <span className="text-xs text-content-muted">
                  Update catalog details and inventory.
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  { label: "Name", name: "name", type: "text" },
                  { label: "Brand", name: "brand", type: "text" },
                  { label: "Category", name: "category", type: "text" },
                  { label: "Price", name: "price", type: "number" },
                  { label: "Stock", name: "quantity", type: "number" },
                  { label: "Release Date", name: "releaseDate", type: "date" },
                ].map((field) => (
                  <label key={field.name} className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-content-muted">
                      {field.label}
                    </span>
                    <input
                      className="input-field"
                      name={field.name}
                      type={field.type}
                      value={
                        field.name === "releaseDate"
                          ? releaseDateValue
                          : product[field.name] || ""
                      }
                      onChange={handleInputChange}
                    />
                  </label>
                ))}
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-xs font-semibold text-content-muted">
                  Description
                </span>
                <textarea
                  className="input-field min-h-[100px] resize-y"
                  name="desc"
                  value={product.desc || ""}
                  onChange={handleInputChange}
                />
              </label>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2.5 text-sm font-medium text-content">
                  <input
                    type="checkbox"
                    name="available"
                    checked={Boolean(product.available)}
                    onChange={handleInputChange}
                    className="h-4 w-4 rounded border-surface-border text-accent focus:ring-accent/30"
                  />
                  Product Available
                </label>
                <input
                  type="file"
                  className="text-sm text-content-muted file:mr-3 file:rounded-premium file:border-0 file:bg-accent/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-accent hover:file:bg-accent/20"
                  onChange={(e) => setImageFile(e.target.files[0])}
                />
                <button type="submit" className="btn-primary ml-auto">
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Product;
