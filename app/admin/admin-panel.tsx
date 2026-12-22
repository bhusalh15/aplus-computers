"use client";

import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  type Timestamp,
} from "firebase/firestore";
import { useEffect, useState, type FormEvent } from "react";
import { getFirebaseAuth, getFirebaseDb } from "../firebase_config";
import { productImageLibrary } from "./product-image-library";

type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  createdAt?: Timestamp;
};

type ProductForm = {
  name: string;
  category: string;
  description: string;
  price: string;
  stock: string;
  imageUrl: string;
};

const initialProductForm: ProductForm = {
  name: "",
  category: "Laptops",
  description: "",
  price: "",
  stock: "0",
  imageUrl: "",
};

const productCategories = [
  "Laptops",
  "Desktop PCs",
  "Components",
  "Accessories",
  "Peripherals",
  "Networking",
  "Other",
];

function getFirebaseErrorCode(error: unknown) {
  return error && typeof error === "object" && "code" in error
    ? String(error.code)
    : "";
}

function getSignInErrorMessage(error: unknown) {
  const code = getFirebaseErrorCode(error);

  if (code === "auth/invalid-credential" || code === "auth/user-not-found") {
    return "That email and password combination wasn’t recognized.";
  }

  if (code === "auth/too-many-requests") {
    return "There have been too many attempts. Please wait a moment and try again.";
  }

  if (code === "auth/operation-not-allowed") {
    return "Email and password sign-in is not enabled for this Firebase project.";
  }

  if (code === "auth/network-request-failed") {
    return "Could not connect to Firebase. Check your internet connection and try again.";
  }

  return "Could not sign in. Check your details and try again.";
}

function getProductSaveErrorMessage(error: unknown) {
  const code = getFirebaseErrorCode(error);

  if (code === "permission-denied") {
    return "Firestore denied the write (permission-denied). Confirm the published rules allow product creation and that your signed-in UID has an admins/{uid} document.";
  }

  if (code === "unauthenticated") {
    return "Your session has expired. Sign in again, then retry.";
  }

  if (code === "unavailable" || code === "network-request-failed") {
    return "Could not reach Firestore. Check your connection and try again.";
  }

  if (code) {
    return `Could not save this product (Firebase error: ${code}). Check the Firestore rules and try again.`;
  }

  return "Could not save this product. Check your Firestore connection and security rules, then try again.";
}

function formatPrice(price: number) {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

function PackageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4.5 7.7 7.5 4.2 7.5-4.2M12 12v8.5M8 5.2l8 4.5" />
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

function SignOutIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8" />
      <path d="M12 6.5 15.5 10 12 13.5M7 10h8.5" />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="admin-brand-mark" aria-hidden="true">
      A<span>+</span>
    </span>
  );
}

function AccessMessage({
  title,
  message,
  onSignOut,
}: {
  title: string;
  message: string;
  onSignOut: () => void;
}) {
  return (
    <main className="admin-auth-page">
      <section className="admin-auth-card admin-message-card">
        <BrandMark />
        <span className="admin-auth-kicker">A+ COMPUTERS · OWNER ACCESS</span>
        <div className="admin-message-icon" aria-hidden="true">
          !
        </div>
        <h1>{title}</h1>
        <p>{message}</p>
        <button className="admin-button admin-button-secondary" onClick={onSignOut}>
          <SignOutIcon />
          Sign out
        </button>
      </section>
    </main>
  );
}

export default function AdminPanel() {
  const [authReady, setAuthReady] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCheckError, setAdminCheckError] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signInError, setSignInError] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [form, setForm] = useState<ProductForm>(initialProductForm);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let authCheckId = 0;

    const unsubscribe = onAuthStateChanged(getFirebaseAuth(), async (user) => {
      const currentCheckId = ++authCheckId;

      if (!isMounted) {
        return;
      }

      setAuthUser(user);
      setSignInError("");
      setAdminCheckError("");

      if (!user) {
        setIsAdmin(false);
        setCheckingAdmin(false);
        setAuthReady(true);
        return;
      }

      setCheckingAdmin(true);

      try {
        const adminDocument = await getDoc(
          doc(getFirebaseDb(), "admins", user.uid),
        );

        if (!isMounted || currentCheckId !== authCheckId) {
          return;
        }

        setIsAdmin(adminDocument.exists());
      } catch (error) {
        if (!isMounted || currentCheckId !== authCheckId) {
          return;
        }

        const code = getFirebaseErrorCode(error);
        setIsAdmin(false);
        setAdminCheckError(
          `We couldn’t verify your access. Check that Cloud Firestore is enabled and the project security rules have been published.${code ? ` (Firebase error: ${code})` : ""}`,
        );
      } finally {
        if (isMounted && currentCheckId === authCheckId) {
          setCheckingAdmin(false);
          setAuthReady(true);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!authReady || !authUser || !isAdmin || checkingAdmin) {
      return;
    }

    setProductsLoading(true);
    setProductsError("");

    const productsQuery = query(
      collection(getFirebaseDb(), "products"),
      orderBy("createdAt", "desc"),
      limit(50),
    );

    return onSnapshot(
      productsQuery,
      (snapshot) => {
        setProducts(
          snapshot.docs.map((productDocument) => ({
            id: productDocument.id,
            ...productDocument.data(),
          })) as Product[],
        );
        setProductsLoading(false);
      },
      (error) => {
        const code = getFirebaseErrorCode(error);
        setProductsError(
          code
            ? `Could not load products (Firebase error: ${code}). Check your Firestore connection and security rules.`
            : "Could not load products. Check your Firestore connection and security rules.",
        );
        setProductsLoading(false);
      },
    );
  }, [authReady, authUser, checkingAdmin, isAdmin]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSigningIn(true);
    setSignInError("");

    try {
      await signInWithEmailAndPassword(
        getFirebaseAuth(),
        email.trim(),
        password,
      );
    } catch (error) {
      setSignInError(getSignInErrorMessage(error));
    } finally {
      setIsSigningIn(false);
    }
  }

  async function handleSignOut() {
    try {
      await signOut(getFirebaseAuth());
    } catch {
      setAdminCheckError("Could not sign out. Please refresh the page and try again.");
    }
  }

  async function handleAddProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setFormSuccess("");

    const name = form.name.trim();
    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!name || !form.price.trim() || !form.stock.trim()) {
      setFormError("Add a product name, price, and stock quantity.");
      return;
    }

    if (!Number.isFinite(price) || price < 0) {
      setFormError("Enter a valid price of zero or more.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setFormError("Stock must be a whole number of zero or more.");
      return;
    }

    setIsSaving(true);

    try {
      await addDoc(collection(getFirebaseDb(), "products"), {
        name,
        category: form.category,
        description: form.description.trim(),
        price,
        stock,
        imageUrl: form.imageUrl.trim(),
        createdAt: serverTimestamp(),
      });

      setForm({ ...initialProductForm });
      setFormSuccess("Product added to your catalogue.");
    } catch (error) {
      setFormError(getProductSaveErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  if (!authReady || (authUser && checkingAdmin)) {
    return (
      <main className="admin-loading-page">
        <div className="admin-loading-card">
          <BrandMark />
          <span className="admin-spinner" aria-hidden="true" />
          <p>Checking your access…</p>
        </div>
      </main>
    );
  }

  if (!authUser) {
    return (
      <main className="admin-auth-page">
        <section className="admin-auth-card">
          <a className="admin-auth-brand" href="/" aria-label="A+ Computers home">
            <BrandMark />
            <span>
              <strong>A+ Computers</strong>
              <small>STORE ADMIN</small>
            </span>
          </a>

          <div className="admin-auth-intro">
            <span className="admin-auth-kicker">OWNER ACCESS</span>
            <h1>Welcome back.</h1>
            <p>Sign in to manage your product catalogue.</p>
          </div>

          <form className="admin-auth-form" onSubmit={handleSignIn}>
            <label className="admin-field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                autoComplete="username"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            <label className="admin-field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {signInError && (
              <p className="admin-form-message admin-form-error" role="alert">
                {signInError}
              </p>
            )}

            <button
              className="admin-button admin-button-primary admin-sign-in-button"
              type="submit"
              disabled={isSigningIn}
            >
              {isSigningIn ? "Signing in…" : "Sign in"}
              {!isSigningIn && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <div className="admin-auth-footnote">
            <span aria-hidden="true">▣</span>
            Protected with Firebase Authentication
          </div>
        </section>
      </main>
    );
  }

  if (adminCheckError) {
    return (
      <AccessMessage
        title="Access couldn’t be verified"
        message={adminCheckError}
        onSignOut={handleSignOut}
      />
    );
  }

  if (!isAdmin) {
    return (
      <AccessMessage
        title="This account isn’t an admin."
        message="Only an account listed in the store’s Firestore admin allowlist can open the product dashboard."
        onSignOut={handleSignOut}
      />
    );
  }

  const inStockCount = products.filter((product) => product.stock > 0).length;
  const outOfStockCount = products.length - inStockCount;
  const selectedImage = productImageLibrary.find(
    (image) => image.src === form.imageUrl,
  );

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-sidebar-brand" href="/" aria-label="A+ Computers home">
          <BrandMark />
          <span>
            <strong>A+ Computers</strong>
            <small>STORE ADMIN</small>
          </span>
        </a>

        <div className="admin-sidebar-section-label">WORKSPACE</div>
        <nav className="admin-sidebar-nav" aria-label="Admin navigation">
          <a className="admin-nav-link admin-nav-link-active" href="/admin/">
            <PackageIcon />
            <span>Products</span>
            <span className="admin-nav-count">{products.length}</span>
          </a>
        </nav>

        <div className="admin-sidebar-spacer" />

        <div className="admin-sidebar-note">
          <span className="admin-sidebar-note-icon" aria-hidden="true">
            ✳
          </span>
          <p>
            A great store starts with
            <strong> great products.</strong>
          </p>
        </div>

        <div className="admin-sidebar-account">
          <span className="admin-account-avatar">
            {authUser.email?.slice(0, 1).toUpperCase() || "A"}
          </span>
          <span className="admin-account-copy">
            <strong>Store owner</strong>
            <small title={authUser.email || ""}>{authUser.email}</small>
          </span>
          <button
            className="admin-sign-out-button"
            onClick={handleSignOut}
            aria-label="Sign out"
            title="Sign out"
          >
            <SignOutIcon />
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">
            <span>Workspace</span>
            <span aria-hidden="true">/</span>
            <strong>Products</strong>
          </div>
          <a className="admin-store-link" href="/">
            View storefront <span aria-hidden="true">↗</span>
          </a>
        </header>

        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <p className="admin-eyebrow">YOUR STORE</p>
              <h1>Product catalogue</h1>
              <p className="admin-page-description">
                Add products and keep your inventory up to date.
              </p>
            </div>
            <a
              className="admin-button admin-button-primary admin-add-shortcut"
              href="#add-product"
            >
              <PlusIcon />
              Add product
            </a>
          </div>

          <section className="admin-stat-grid" aria-label="Product overview">
            <article className="admin-stat-card">
              <span className="admin-stat-icon admin-stat-icon-blue">
                <PackageIcon />
              </span>
              <span className="admin-stat-copy">
                <small>Products shown</small>
                <strong>{productsLoading ? "—" : products.length}</strong>
                <span>Latest products</span>
              </span>
            </article>
            <article className="admin-stat-card">
              <span
                className="admin-stat-icon admin-stat-icon-green"
                aria-hidden="true"
              >
                ✓
              </span>
              <span className="admin-stat-copy">
                <small>In stock</small>
                <strong>{productsLoading ? "—" : inStockCount}</strong>
                <span>Ready for customers</span>
              </span>
            </article>
            <article className="admin-stat-card">
              <span
                className="admin-stat-icon admin-stat-icon-orange"
                aria-hidden="true"
              >
                !
              </span>
              <span className="admin-stat-copy">
                <small>Out of stock</small>
                <strong>{productsLoading ? "—" : outOfStockCount}</strong>
                <span>Need a restock</span>
              </span>
            </article>
          </section>

          <div className="admin-dashboard-grid">
            <section className="admin-panel admin-products-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>Recent products</h2>
                  <p>Your 50 most recently added items</p>
                </div>
                <span className="admin-live-indicator">
                  <i />
                  Live
                </span>
              </div>

              {productsError && (
                <p className="admin-form-message admin-form-error" role="alert">
                  {productsError}
                </p>
              )}

              {productsLoading ? (
                <div className="admin-list-loading">
                  <span className="admin-spinner" aria-hidden="true" />
                  <span>Loading your products…</span>
                </div>
              ) : products.length === 0 ? (
                <div className="admin-empty-state">
                  <span className="admin-empty-icon">
                    <PackageIcon />
                  </span>
                  <h3>No products yet</h3>
                  <p>
                    Add your first product and it will appear here for you to
                    manage.
                  </p>
                  <a
                    className="admin-button admin-button-secondary"
                    href="#add-product"
                  >
                    <PlusIcon />
                    Add your first product
                  </a>
                </div>
              ) : (
                <div className="admin-product-list">
                  {products.map((product) => (
                    <article className="admin-product-row" key={product.id}>
                      {product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="admin-product-image"
                          src={product.imageUrl}
                          alt=""
                          loading="lazy"
                        />
                      ) : (
                        <span className="admin-product-placeholder">
                          <PackageIcon />
                        </span>
                      )}
                      <div className="admin-product-info">
                        <strong title={product.name}>{product.name}</strong>
                        <span>{product.category}</span>
                        {product.description && (
                          <small
                            className="admin-product-description"
                            title={product.description}
                          >
                            {product.description}
                          </small>
                        )}
                      </div>
                      <div className="admin-product-price">
                        <strong>{formatPrice(product.price)}</strong>
                        <span>Price</span>
                      </div>
                      <span
                        className={`admin-stock-badge ${
                          product.stock > 0
                            ? "admin-stock-in"
                            : "admin-stock-out"
                        }`}
                      >
                        <i />
                        {product.stock > 0
                          ? `${product.stock} in stock`
                          : "Out of stock"}
                      </span>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="admin-panel admin-add-panel" id="add-product">
              <div className="admin-panel-heading">
                <div>
                  <h2>Add a product</h2>
                  <p>Enter the basic product details.</p>
                </div>
                <span className="admin-form-heading-icon">
                  <PlusIcon />
                </span>
              </div>

              <form className="admin-product-form" onSubmit={handleAddProduct}>
                <label className="admin-field">
                  <span>
                    Product name <b>*</b>
                  </span>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. A+ Pro Laptop 14"
                    maxLength={120}
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    required
                  />
                </label>

                <div className="admin-form-two-columns">
                  <label className="admin-field">
                    <span>
                      Category <b>*</b>
                    </span>
                    <select
                      name="category"
                      value={form.category}
                      onChange={(event) =>
                        setForm({ ...form, category: event.target.value })
                      }
                      required
                    >
                      {productCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="admin-field">
                    <span>
                      Price <b>*</b>
                      <small>Store currency</small>
                    </span>
                    <input
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={form.price}
                      onChange={(event) =>
                        setForm({ ...form, price: event.target.value })
                      }
                      required
                    />
                  </label>
                </div>

                <label className="admin-field">
                  <span>
                    Stock quantity <b>*</b>
                  </span>
                  <input
                    type="number"
                    name="stock"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    placeholder="0"
                    value={form.stock}
                    onChange={(event) =>
                      setForm({ ...form, stock: event.target.value })
                    }
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>Description</span>
                  <textarea
                    name="description"
                    rows={3}
                    maxLength={1000}
                    placeholder="A short description of this product…"
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                  />
                </label>

                <section
                  className="admin-image-picker"
                  aria-labelledby="product-image-label"
                >
                  <div className="admin-image-picker-heading">
                    <div>
                      <h3 id="product-image-label">
                        Product image <small>Optional</small>
                      </h3>
                      <p>Choose a photo from the site image library.</p>
                    </div>
                    {form.imageUrl && (
                      <button
                        className="admin-image-clear"
                        type="button"
                        onClick={() =>
                          setForm((current) => ({
                            ...current,
                            imageUrl: "",
                          }))
                        }
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div
                    className={`admin-image-preview ${
                      form.imageUrl ? "admin-image-preview-selected" : ""
                    }`}
                    aria-live="polite"
                  >
                    {form.imageUrl ? (
                      <>
                        <span className="admin-image-preview-art">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={form.imageUrl}
                            alt={
                              selectedImage?.alt ??
                              "Selected product image preview"
                            }
                          />
                        </span>
                        <span className="admin-image-preview-copy">
                          <strong>{selectedImage?.name ?? "Selected image"}</strong>
                          <small>
                            {selectedImage
                              ? "This photo will be hosted with your site."
                              : "This image is already linked to the product."}
                          </small>
                        </span>
                      </>
                    ) : (
                      <span className="admin-image-preview-empty">
                        <span
                          className="admin-image-preview-placeholder-icon"
                          aria-hidden="true"
                        >
                          ▧
                        </span>
                        <span>
                          <strong>No image selected</strong>
                          <small>Choose a photo below to preview it here.</small>
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="admin-image-library-heading">
                    <span>Demo image library</span>
                    <small>{productImageLibrary.length} photos</small>
                  </div>
                  <div
                    className="admin-image-library"
                    role="group"
                    aria-label="Available product images"
                  >
                    {productImageLibrary.map((image) => {
                      const isSelected = form.imageUrl === image.src;

                      return (
                        <button
                          className={`admin-image-option ${
                            isSelected ? "admin-image-option-selected" : ""
                          }`}
                          type="button"
                          key={image.src}
                          aria-label={`Select ${image.name}`}
                          aria-pressed={isSelected}
                          onClick={() => {
                            setForm((current) => ({
                              ...current,
                              imageUrl: image.src,
                            }));
                            setFormError("");
                            setFormSuccess("");
                          }}
                        >
                          <span className="admin-image-option-art">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={image.src} alt="" loading="lazy" />
                            {isSelected && (
                              <span
                                className="admin-image-option-check"
                                aria-hidden="true"
                              >
                                ✓
                              </span>
                            )}
                          </span>
                          <span className="admin-image-option-copy">
                            <strong>{image.name}</strong>
                            <small>{image.category}</small>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="admin-field-hint">
                    Demo photos are committed in{" "}
                    <code>public/images/products</code> and deployed with the
                    site.
                  </p>
                </section>

                {formError && (
                  <p className="admin-form-message admin-form-error" role="alert">
                    {formError}
                  </p>
                )}
                {formSuccess && (
                  <p
                    className="admin-form-message admin-form-success"
                    role="status"
                  >
                    <span aria-hidden="true">✓</span>
                    {formSuccess}
                  </p>
                )}

                <button
                  className="admin-button admin-button-primary admin-save-button"
                  type="submit"
                  disabled={isSaving}
                >
                  {isSaving ? "Saving product…" : "Save product"}
                  {!isSaving && <span aria-hidden="true">→</span>}
                </button>
                <p className="admin-required-note">
                  <b>*</b> Required fields
                </p>
              </form>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
