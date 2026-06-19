const Footer = () => (
  <footer className="mt-auto border-t border-surface-border bg-surface-secondary/50">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <a
            href="/"
            className="flex items-center gap-2 text-lg font-bold text-content"
          >
            <span className="flex h-2 w-2 rounded-full bg-accent" />
            Shoppify
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-content-muted">
            A premium e-commerce experience built for modern shopping. Quality
            products, elegant design.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-content-muted">
            Shop
          </h4>
          <ul className="mt-4 space-y-2.5">
            {["Home", "Add Product", "Cart"].map((link) => (
              <li key={link}>
                <a
                  href={
                    link === "Home"
                      ? "/"
                      : link === "Cart"
                        ? "/cart"
                        : "/add_product"
                  }
                  className="text-sm text-content-muted transition-colors duration-300 hover:text-accent"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-content-muted">
            Categories
          </h4>
          <ul className="mt-4 space-y-2.5">
            {["Laptop", "Mobile", "Fashion", "Electronics"].map((cat) => (
              <li key={cat}>
                <span className="text-sm text-content-muted">{cat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-content-muted">
            Support
          </h4>
          <ul className="mt-4 space-y-2.5">
            {["Help Center", "Shipping", "Returns", "Contact"].map((item) => (
              <li key={item}>
                <span className="text-sm text-content-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-surface-border pt-8 sm:flex-row">
        <p className="text-xs text-content-muted">
          &copy; {new Date().getFullYear()} Shoppify. All rights reserved.
        </p>
        <div className="flex gap-4">
          {["bi-twitter-x", "bi-instagram", "bi-github"].map((icon) => (
            <a
              key={icon}
              href="#"
              className="flex h-9 w-9 items-center justify-center rounded-premium border border-surface-border text-content-muted transition-all duration-300 hover:border-accent/30 hover:text-accent"
              aria-label={icon}
            >
              <i className={`bi ${icon}`} />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
