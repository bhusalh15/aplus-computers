"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

type ArtworkKind = "laptop" | "desktop" | "monitor" | "headphones";
type Category = "All gear" | "Laptops" | "Desktops" | "Monitors" | "Audio";

type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "All gear">;
  description: string;
  price: number;
  wasPrice?: number;
  rating: string;
  reviews: number;
  badge?: string;
  artwork: ArtworkKind;
};

const categories: Category[] = [
  "All gear",
  "Laptops",
  "Desktops",
  "Monitors",
  "Audio",
];

const products: Product[] = [
  {
    id: "novabook",
    name: "NovaBook Air 14",
    category: "Laptops",
    description: "Light to carry. Ready for just about anything.",
    price: 899,
    wasPrice: 1099,
    rating: "4.9",
    reviews: 128,
    badge: "BEST SELLER",
    artwork: "laptop",
  },
  {
    id: "apex-studio",
    name: "Apex Studio Tower",
    category: "Desktops",
    description: "Big creative energy, right out of the box.",
    price: 1499,
    rating: "4.8",
    reviews: 86,
    badge: "JUST LANDED",
    artwork: "desktop",
  },
  {
    id: "clearview",
    name: "ClearView 27” 4K",
    category: "Monitors",
    description: "The little details deserve the big screen.",
    price: 399,
    wasPrice: 449,
    rating: "4.9",
    reviews: 74,
    artwork: "monitor",
  },
  {
    id: "sonicflow",
    name: "SonicFlow Wireless",
    category: "Audio",
    description: "Your focus playlist, with room to breathe.",
    price: 149,
    rating: "4.7",
    reviews: 203,
    badge: "STAFF PICK",
    artwork: "headphones",
  },
];

const collections: {
  category: Exclude<Category, "All gear">;
  title: string;
  copy: string;
  artwork: ArtworkKind;
  className: string;
}[] = [
  {
    category: "Laptops",
    title: "Go where ideas go.",
    copy: "Meet your everyday sidekick.",
    artwork: "laptop",
    className: "collection-blue",
  },
  {
    category: "Desktops",
    title: "Make room for more.",
    copy: "Power up your whole setup.",
    artwork: "desktop",
    className: "collection-violet",
  },
  {
    category: "Audio",
    title: "Find your own frequency.",
    copy: "Turn the outside world down.",
    artwork: "headphones",
    className: "collection-peach",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 8.5h14l1 12H4l1-12Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h13m-5-5 5 5-5 5" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="m8 1.5 1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6L8 1.5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5 5 10 10M15 5 5 15" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <CloseIcon />
  ) : (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 6h14M3 10h14M3 14h14" />
    </svg>
  );
}

function ProductArtwork({ kind }: { kind: ArtworkKind }) {
  if (kind === "laptop") {
    return (
      <svg
        className="product-illustration"
        viewBox="0 0 360 230"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="180" cy="208" rx="119" ry="12" fill="#243653" opacity=".12" />
        <rect x="91" y="18" width="178" height="135" rx="12" fill="#263346" />
        <rect x="98" y="25" width="164" height="121" rx="7" fill="#111C2C" />
        <path
          d="M105 132V33h150v99c-29-24-48-28-75-3-24 22-50 22-75 3Z"
          fill="#284B82"
        />
        <path
          d="M105 132c27-32 48-38 75-12 24 23 48 19 75-13v25H105Z"
          fill="#74A6F8"
        />
        <circle cx="180" cy="86" r="26" fill="#B6D7FF" opacity=".72" />
        <path d="M59 157h242l31 25H28l31-25Z" fill="#C5CED8" />
        <path d="M92 159h176l12 11H80l12-11Z" fill="#9DA9B9" />
        <path d="M154 174h52l-5 5h-42l-5-5Z" fill="#8794A5" />
        <path d="M28 182h304l-12 8H40l-12-8Z" fill="#E5EAF0" />
      </svg>
    );
  }

  if (kind === "desktop") {
    return (
      <svg
        className="product-illustration"
        viewBox="0 0 360 230"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="180" cy="209" rx="88" ry="11" fill="#292443" opacity=".13" />
        <rect x="111" y="17" width="138" height="178" rx="20" fill="#18202E" />
        <rect x="121" y="28" width="117" height="155" rx="13" fill="#222D3D" />
        <path d="M129 37h101v137H129V37Z" fill="#192337" />
        <circle cx="179" cy="85" r="31" fill="#283B5E" stroke="#85A6FC" strokeWidth="3" />
        <circle cx="179" cy="85" r="21" fill="#172642" stroke="#A3BDFF" strokeWidth="2" />
        <circle cx="179" cy="85" r="7" fill="#87A9FF" />
        <circle cx="179" cy="144" r="22" fill="#283B5E" stroke="#A89BFF" strokeWidth="3" />
        <circle cx="179" cy="144" r="13" fill="#172642" stroke="#D0B8FF" strokeWidth="2" />
        <circle cx="179" cy="144" r="5" fill="#B7A1FF" />
        <path d="M222 43v127" stroke="#536176" strokeWidth="3" strokeLinecap="round" />
        <path d="M225 182h5" stroke="#A8F0D0" strokeWidth="4" strokeLinecap="round" />
        <path d="M124 197h112" stroke="#0F1622" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "monitor") {
    return (
      <svg
        className="product-illustration"
        viewBox="0 0 360 230"
        fill="none"
        aria-hidden="true"
      >
        <ellipse cx="180" cy="209" rx="116" ry="11" fill="#263856" opacity=".12" />
        <rect x="49" y="25" width="262" height="151" rx="13" fill="#222C3A" />
        <rect x="58" y="34" width="244" height="133" rx="7" fill="#13243A" />
        <path
          d="M64 160c39-48 61-52 96-20 35 33 70 35 136-24v47H64v-3Z"
          fill="#7298E9"
        />
        <path d="M64 132c45-28 68-43 105-18 29 20 59 19 133-33v78H64v-27Z" fill="#344E9B" />
        <circle cx="226" cy="73" r="22" fill="#F6D69B" />
        <path d="M167 177h26v19h-26z" fill="#AEB9C7" />
        <path d="M145 197h70l12 8H133l12-8Z" fill="#C9D0DA" />
        <path d="M49 176h262" stroke="#596474" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg
      className="product-illustration"
      viewBox="0 0 360 230"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="180" cy="202" rx="84" ry="10" fill="#593A34" opacity=".12" />
      <path
        d="M101 127V99a79 79 0 0 1 158 0v28"
        stroke="#252B37"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path d="M107 101a73 73 0 0 1 146 0" stroke="#788397" strokeWidth="5" />
      <rect x="82" y="103" width="53" height="83" rx="22" fill="#202836" />
      <rect x="225" y="103" width="53" height="83" rx="22" fill="#202836" />
      <rect x="91" y="112" width="35" height="65" rx="16" fill="#617798" />
      <rect x="234" y="112" width="35" height="65" rx="16" fill="#617798" />
      <path d="M106 119v49M249 119v49" stroke="#A9BEDB" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SearchForm({
  value,
  onChange,
  onSubmit,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  className?: string;
}) {
  return (
    <form className={`search-form ${className}`} role="search" onSubmit={onSubmit}>
      <SearchIcon />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search gear"
        aria-label="Search products"
        aria-keyshortcuts="Control+K Meta+K"
      />
      <kbd aria-hidden="true">⌘ K</kbd>
    </form>
  );
}

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (product: Product) => void;
}) {
  return (
    <article className="product-card">
      <div className={`product-art product-art-${product.artwork}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <ProductArtwork kind={product.artwork} />
      </div>
      <div className="product-card-body">
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="product-rating">
            <StarIcon />
            {product.rating}
            <span className="review-count">({product.reviews})</span>
          </span>
        </div>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-buy-row">
          <div className="product-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.wasPrice && <del>{formatPrice(product.wasPrice)}</del>}
          </div>
          <button
            className="add-button"
            type="button"
            onClick={() => onAdd(product)}
            aria-label={`Add ${product.name} to bag`}
          >
            <PlusIcon />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All gear");
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    function handleSearchShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.querySelector<HTMLInputElement>(".desktop-search input")?.focus();
      }
    }

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All gear" || product.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  function chooseCategory(category: Category) {
    setActiveCategory(category);
    setMobileMenuOpen(false);
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMobileMenuOpen(false);
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  }

  function addToBag(product: Product) {
    setCart((currentCart) => [...currentCart, product]);
    setNotice(`${product.name} added to your bag`);
  }

  const subtotal = cart.reduce((total, product) => total + product.price, 0);

  return (
    <>
      <div className="announcement">
        <span className="announcement-sparkle">✳</span>
        <p>
          A warm welcome to A+ <span>—</span> your next great setup starts here.
        </p>
        <a href="#featured">
          Meet the favorites <ArrowIcon diagonal />
        </a>
      </div>

      <header className="site-header">
        <div className="nav-shell">
          <a className="brand" href="/" aria-label="A+ Computers home">
            <span className="brand-mark">A<span>+</span></span>
            <span className="brand-name">
              A+ Computers
              <small>TECH FOR WHAT&apos;S NEXT</small>
            </span>
          </a>

          <nav
            className={`nav-links ${mobileMenuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a href="#featured" onClick={() => chooseCategory("All gear")}>
              Shop all
            </a>
            <a href="#featured" onClick={() => chooseCategory("Laptops")}>
              Laptops
            </a>
            <a href="#featured" onClick={() => chooseCategory("Desktops")}>
              Desktops
            </a>
            <a href="#collections">Discover</a>
            <a href="#support">Our promise</a>
            <SearchForm
              className="mobile-search"
              value={query}
              onChange={setQuery}
              onSubmit={handleSearch}
            />
          </nav>

          <div className="nav-actions">
            <SearchForm
              className="desktop-search"
              value={query}
              onChange={setQuery}
              onSubmit={handleSearch}
            />
            <button
              className="bag-button"
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open bag, ${cart.length} items`}
            >
              <BagIcon />
              <span className="bag-label">Bag</span>
              <span className="bag-count">{cart.length}</span>
            </button>
            <button
              className="mobile-menu-button"
              type="button"
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon open={mobileMenuOpen} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <span className="eyebrow-dot" />
              YOUR NEXT FAVORITE TECH STORE
            </span>
            <h1 id="hero-title">
              Good tech.
              <br />
              <span>Great things.</span>
            </h1>
            <p className="hero-description">
              Find the gear that makes work flow, play pop, and everyday life
              feel a little more A+.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#featured">
                Shop the favorites <ArrowIcon />
              </a>
              <a className="text-link hero-text-link" href="#collections">
                Take a look around <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-social-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>J</span>
                <span>M</span>
                <span>A</span>
              </div>
              <div>
                <span className="proof-stars" aria-label="Rated 5 out of 5">
                  ★★★★★
                </span>
                <p>Loved by people who love good tech</p>
              </div>
            </div>
          </div>

          <div className="hero-visual" role="img" aria-label="Featured NovaBook Air laptop">
            <div className="visual-glow" />
            <div className="visual-grid" />
            <span className="visual-label">
              <span className="visual-label-dot" />
              MEET THE NOVABOOK AIR
            </span>
            <div className="hero-artwork">
              <ProductArtwork kind="laptop" />
            </div>
            <div className="floating-spec spec-top">
              <span className="spec-icon">14″</span>
              <span>
                <strong>Big, bright ideas</strong>
                <small>Brilliant display</small>
              </span>
            </div>
            <div className="floating-spec spec-bottom">
              <span className="spec-check">✓</span>
              <span>
                <strong>Ready when you are</strong>
                <small>All-day battery life</small>
              </span>
              <ArrowIcon diagonal />
            </div>
            <span className="visual-index">01 <span>/ 04</span></span>
          </div>
        </section>

        <section className="trust-row page-width" aria-label="Shopping benefits">
          <div className="trust-item">
            <span className="trust-icon trust-icon-blue">↗</span>
            <span>
              <strong>Free shipping</strong>
              <small>On orders over $75</small>
            </span>
          </div>
          <span className="trust-divider" />
          <div className="trust-item">
            <span className="trust-icon trust-icon-peach">♡</span>
            <span>
              <strong>Easy 30-day returns</strong>
              <small>Try it. Love it. Keep it.</small>
            </span>
          </div>
          <span className="trust-divider" />
          <div className="trust-item">
            <span className="trust-icon trust-icon-green">✳</span>
            <span>
              <strong>Real people, real help</strong>
              <small>Here when you need us</small>
            </span>
          </div>
        </section>

        <section className="featured-section page-width" id="featured">
          <div className="section-heading">
            <div>
              <span className="eyebrow section-eyebrow">THE GOOD STUFF</span>
              <h2>Meet your next favorite.</h2>
              <p>Thoughtful picks. No tech-degree required.</p>
            </div>
            <a className="text-link section-link" href="#collections">
              Browse collections <ArrowIcon diagonal />
            </a>
          </div>

          <div className="filter-row" aria-label="Filter products by category">
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  className={`filter-chip ${activeCategory === category ? "is-active" : ""}`}
                  type="button"
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="result-count" aria-live="polite">
              {visibleProducts.length} {visibleProducts.length === 1 ? "pick" : "picks"}
            </p>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToBag} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-state-mark">A+</span>
              <h3>No matches just yet.</h3>
              <p>Try a different search, or take a look at all our favorites.</p>
              <button
                className="button button-dark"
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All gear");
                }}
              >
                Show me everything <ArrowIcon />
              </button>
            </div>
          )}
        </section>

        <section className="collections-section page-width" id="collections">
          <div className="section-heading collection-heading">
            <div>
              <span className="eyebrow section-eyebrow">PICK YOUR PATH</span>
              <h2>A little something for every setup.</h2>
            </div>
            <p>Start with what you need. We&apos;ll help with the rest.</p>
          </div>

          <div className="collection-grid">
            {collections.map((collection, index) => (
              <button
                className={`collection-card ${collection.className}`}
                type="button"
                key={collection.category}
                onClick={() => chooseCategory(collection.category)}
              >
                <span className="collection-number">0{index + 1}</span>
                <span className="collection-copy">
                  <strong>{collection.title}</strong>
                  <small>{collection.copy}</small>
                  <span className="collection-link">
                    Explore {collection.category.toLowerCase()} <ArrowIcon />
                  </span>
                </span>
                <span className="collection-art">
                  <ProductArtwork kind={collection.artwork} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="promise-section page-width" id="support">
          <div className="promise-inner">
            <div className="promise-mark" aria-hidden="true">
              <span>A</span>
              <small>+</small>
            </div>
            <div className="promise-copy">
              <span className="eyebrow">A LITTLE MORE HUMAN</span>
              <h2>Good tech is great.<br />Feeling good about it is better.</h2>
              <p>
                We keep the picks thoughtful and the advice friendly. Not sure
                what fits? We&apos;re happy to help you find your match.
              </p>
            </div>
            <a className="button button-light promise-button" href="#featured">
              Find your match <ArrowIcon />
            </a>
            <span className="promise-decoration decoration-one" />
            <span className="promise-decoration decoration-two" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main page-width">
          <a className="brand footer-brand" href="/" aria-label="A+ Computers home">
            <span className="brand-mark">A<span>+</span></span>
            <span className="brand-name">
              A+ Computers
              <small>TECH FOR WHAT&apos;S NEXT</small>
            </span>
          </a>
          <p>Good tech. Great things. And a little more joy in your day.</p>
          <a className="footer-back-top" href="#">
            Back to top ↑
          </a>
        </div>
        <div className="footer-bottom page-width">
          <span>© 2026 A+ Computers. Made for the curious.</span>
          <span>Demo storefront · No real orders or payments</span>
        </div>
      </footer>

      {notice && (
        <div className="toast" role="status">
          <span className="toast-check">✓</span>
          <span>{notice}</span>
          <button type="button" onClick={() => setCartOpen(true)}>
            View bag
          </button>
          <button
            className="toast-close"
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <CloseIcon />
          </button>
        </div>
      )}

      {cartOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setCartOpen(false)}
          role="presentation"
        >
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-heading">
              <div>
                <span className="eyebrow">YOUR LITTLE PILE OF GOOD TECH</span>
                <h2 id="cart-title">Your bag <span>({cart.length})</span></h2>
              </div>
              <button
                className="drawer-close"
                type="button"
                aria-label="Close bag"
                onClick={() => setCartOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>

            {cart.length > 0 ? (
              <>
                <div className="cart-items">
                  {cart.map((product, index) => (
                    <div className="cart-item" key={`${product.id}-${index}`}>
                      <div className={`cart-item-art product-art-${product.artwork}`}>
                        <ProductArtwork kind={product.artwork} />
                      </div>
                      <div className="cart-item-copy">
                        <strong>{product.name}</strong>
                        <span>{product.category}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setCart((currentCart) =>
                              currentCart.filter((_, itemIndex) => itemIndex !== index),
                            )
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <strong className="cart-item-price">{formatPrice(product.price)}</strong>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="subtotal-row">
                    <span>Subtotal</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>
                  <p>Shipping and any applicable taxes are calculated at checkout.</p>
                  <button
                    className="button button-dark checkout-button"
                    type="button"
                    onClick={() => {
                      setCart([]);
                      setCartOpen(false);
                      setNotice("Demo checkout complete — no payment was taken.");
                    }}
                  >
                    Try demo checkout <ArrowIcon />
                  </button>
                  <span className="demo-note">Just a demo — your wallet is safe with us.</span>
                </div>
              </>
            ) : (
              <div className="cart-empty">
                <span className="empty-bag-icon"><BagIcon /></span>
                <h3>Your bag is taking a breather.</h3>
                <p>Add a favorite and it&apos;ll show up here.</p>
                <button
                  className="button button-dark"
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Find a favorite <ArrowIcon />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
