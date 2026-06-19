import { Link } from "react-router-dom";
import useHomeController from "../../controllers/useHomeController";
import EmptyState from "../ui/EmptyState";
import Badge from "../ui/Badge";
import CategoryFilter from "./CategoryFilter";
import { ProductGridSkeleton } from "../ui/SkeletonCard";

const Home = ({ selectedCategory, onSelectCategory }) => {
  const { filteredProducts, isError, isLoadingImages, addToCart } =
    useHomeController({ selectedCategory });

  if (isError) {
    return (
      <div className="page-container">
        <EmptyState
          icon={<i className="bi bi-exclamation-triangle" />}
          title="Something went wrong"
          description="We couldn't load the product catalog. Please check your connection and try again."
        />
      </div>
    );
  }

  return (
    <main className="page-container">
      <div className="mb-2 animate-slide-up">
        <h1 className="text-2xl font-bold tracking-tight text-content sm:text-3xl">
          Discover Products
        </h1>
        <p className="mt-1.5 text-sm text-content-muted">
          Curated collection of premium items for every lifestyle.
        </p>
      </div>

      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />

      {selectedCategory && (
        <div className="mb-6 flex items-center gap-2 animate-fade-in">
          <span className="text-sm text-content-muted">Filtered by</span>
          <Badge variant="accent">{selectedCategory}</Badge>
        </div>
      )}

      {isLoadingImages && filteredProducts.length === 0 ? (
        <ProductGridSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.length === 0 ? (
            <EmptyState
              icon={<i className="bi bi-box-seam" />}
              title="No Products Available"
              description={
                selectedCategory
                  ? `No products found in the ${selectedCategory} category.`
                  : "Products you add to the catalog will appear here."
              }
              action={
                <a href="/add_product" className="btn-primary">
                  <i className="bi bi-plus-lg" />
                  Add Product
                </a>
              }
            />
          ) : (
            filteredProducts.map((product, index) => {
              const { id, brand, name, price, imageUrl, quantity, available } =
                product;
              const isAvailable = available && Number(quantity || 0) > 0;

              return (
                <div
                  key={id}
                  className={`group relative overflow-hidden rounded-premium-lg border border-surface-border bg-surface-card shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/20 hover:shadow-soft-md ${
                    !isAvailable ? "opacity-70" : ""
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Link
                    to={`/product/${id}`}
                    className="block text-inherit no-underline"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-secondary">
                      {imageUrl ? (
                        <>
                          <img
                            src={imageUrl}
                            alt={name}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        </>
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <i className="bi bi-image text-4xl text-content-muted/40" />
                        </div>
                      )}
                      <div className="absolute left-3 top-3">
                        <Badge variant={isAvailable ? "success" : "error"}>
                          {isAvailable ? `${quantity} in stock` : "Out of stock"}
                        </Badge>
                      </div>
                      <button
                        type="button"
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-surface-border/50 bg-surface-card/80 text-content-muted backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-accent/30 hover:text-accent"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Add to wishlist"
                      >
                        <i className="bi bi-heart" />
                      </button>
                    </div>

                    <div className="flex items-end justify-between gap-4 p-5">
                      <div className="min-w-0">
                        <h5 className="truncate text-[15px] font-semibold tracking-wide text-content">
                          {name}
                        </h5>
                        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-content-muted">
                          {brand}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2.5">
                        <span className="text-lg font-bold tracking-tight text-content">
                          ${price}
                        </span>
                        <button
                          type="button"
                          className="btn-primary !px-4 !py-2 text-xs"
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                          }}
                          disabled={!isAvailable}
                        >
                          {isAvailable ? "Add to Cart" : "Unavailable"}
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })
          )}
        </div>
      )}
    </main>
  );
};

export default Home;
