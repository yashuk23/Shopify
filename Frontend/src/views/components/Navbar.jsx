import useNavbarController from "../../controllers/useNavbarController";

const Navbar = ({ onSelectCategory, selectedCategory }) => {
  const {
    categories,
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
  } = useNavbarController({ onSelectCategory });

  const navLinkClass =
    "rounded-premium px-3 py-2 text-sm font-medium text-content-muted transition-all duration-300 hover:bg-surface-secondary hover:text-content";

  const activeLinkClass =
    "rounded-premium bg-accent/10 px-3 py-2 text-sm font-semibold text-accent";

  return (
    <header className="fixed inset-x-0 top-0 z-50 glass-nav">
      <nav className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="https://github.com/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-content"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_rgba(165,106,67,0.15)] dark:shadow-[0_0_0_4px_rgba(192,132,87,0.2)]" />
          Shoppify
        </a>

        <div className="hidden items-center gap-1 md:flex">
          <a href="/" className={activeLinkClass}>
            Home
          </a>
          <a href="/add_product" className={navLinkClass}>
            Add Product
          </a>
          <div className="relative group">
            <button
              type="button"
              className={`${navLinkClass} flex items-center gap-1`}
              aria-haspopup="true"
            >
              Categories
              <i className="bi bi-chevron-down text-[10px]" />
            </button>
            <ul className="invisible absolute left-0 top-full z-50 mt-2 min-w-[200px] rounded-premium-lg border border-surface-border bg-surface-card p-2 opacity-0 shadow-soft-lg transition-all duration-300 group-hover:visible group-hover:opacity-100">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    className={`w-full rounded-premium px-3 py-2.5 text-left text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-accent/10 text-accent"
                        : "text-content-muted hover:bg-surface-secondary hover:text-content"
                    }`}
                    onClick={() => handleCategorySelect(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label="Toggle color theme"
          >
            <span
              className="theme-toggle-thumb"
              style={{
                left: theme === "dark" ? "calc(100% - 1.875rem)" : "0.25rem",
              }}
            >
              <i
                className={`bi ${theme === "dark" ? "bi-moon-fill" : "bi-sun-fill"} text-accent`}
              />
            </span>
          </button>

          <a
            href="/cart"
            className="hidden items-center gap-2 rounded-premium border border-surface-border bg-surface-card px-4 py-2 text-sm font-semibold text-content shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:text-accent sm:flex"
          >
            <i className="bi bi-bag" />
            Cart
          </a>

          <div className="relative hidden sm:block">
            <div className="relative">
              <i className="bi bi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-content-muted" />
              <input
                className="input-field w-44 pl-10 lg:w-56"
                type="search"
                placeholder="Search..."
                aria-label="Search"
                value={input}
                onChange={(e) => handleChange(e.target.value)}
                onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
                onFocus={() => input.length >= 1 && setShowSearchResults(true)}
              />
            </div>
            {showSearchResults && (
              <ul className="absolute right-0 top-full z-50 mt-2 w-72 rounded-premium-lg border border-surface-border bg-surface-card p-2 shadow-soft-lg">
                {searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <li key={result.id}>
                      <a
                        href={`/product/${result.id}`}
                        className="flex items-center gap-2.5 rounded-premium px-3 py-2.5 text-sm font-medium text-content-muted transition-all duration-300 hover:bg-surface-secondary hover:text-content"
                      >
                        <i className="bi bi-box-seam text-xs" />
                        {result.name}
                      </a>
                    </li>
                  ))
                ) : (
                  noResults && (
                    <p className="px-3 py-4 text-center text-sm text-status-error">
                      No product found
                    </p>
                  )
                )}
              </ul>
            )}
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-premium border border-surface-border bg-surface-card text-content md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <i className={`bi ${mobileMenuOpen ? "bi-x-lg" : "bi-list"}`} />
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-surface-border bg-surface-card/95 px-4 py-5 backdrop-blur-2xl md:hidden">
          <div className="mb-5">
            <div className="relative">
              <i className="bi bi-search absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-content-muted" />
              <input
                className="input-field pl-10"
                type="search"
                placeholder="Search products..."
                aria-label="Search"
                value={input}
                onChange={(e) => handleChange(e.target.value)}
              />
            </div>
            {showSearchResults && searchResults.length > 0 && (
              <ul className="mt-2 rounded-premium-lg border border-surface-border bg-surface-card p-2">
                {searchResults.map((result) => (
                  <li key={result.id}>
                    <a
                      href={`/product/${result.id}`}
                      className="block rounded-premium px-3 py-2 text-sm font-medium text-content-muted hover:bg-surface-secondary"
                    >
                      {result.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <a href="/" className={activeLinkClass}>
              Home
            </a>
            <a href="/add_product" className={navLinkClass}>
              Add Product
            </a>
            <a href="/cart" className={navLinkClass}>
              <i className="bi bi-bag mr-2" />
              Cart
            </a>
            <p className="mt-3 px-3 text-[10px] font-bold uppercase tracking-widest text-content-muted">
              Categories
            </p>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`${navLinkClass} text-left ${
                  selectedCategory === category ? "!bg-accent/10 !text-accent" : ""
                }`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
