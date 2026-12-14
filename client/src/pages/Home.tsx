import { useMemo, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  CreditCard,
  Heart,
  Menu,
  Minus,
  Package,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { categories, formatPrice, getProduct, products, type Category, type Product } from "@/data/catalog";
import { useStore } from "@/lib/store";

type View = "home" | "shop" | "category";

type ShellProps = {
  children: React.ReactNode;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

const navItems = [
  { label: "Women", path: "/category/Women" },
  { label: "Men", path: "/category/Men" },
  { label: "Objects", path: "/category/Objects" },
  { label: "Journal", path: "/#journal" },
];

function Header({ setCartOpen, setSearchOpen }: Pick<ShellProps, "setCartOpen" | "setSearchOpen">) {
  const [, setLocation] = useLocation();
  const { cartCount, wishlist } = useStore();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <div className="announcement">Complimentary delivery on orders over €250 <span>—</span> Complimentary returns within 30 days</div>
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button mobile-menu-button" aria-label="Open menu" onClick={() => setMobileNavOpen((open) => !open)}>
            {mobileNavOpen ? <X size={19} strokeWidth={1.4} /> : <Menu size={19} strokeWidth={1.4} />}
          </button>
          <button className="wordmark" onClick={() => setLocation("/")} aria-label="Atelier Noir home">
            <span className="monogram">AN</span>
            <span>Atelier Noir</span>
          </button>
          <nav className={`primary-nav ${mobileNavOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.label} href={item.path} onClick={() => setMobileNavOpen(false)}>{item.label}</Link>
            ))}
            <Link href="/shop" onClick={() => setMobileNavOpen(false)}>All pieces</Link>
          </nav>
          <div className="header-actions">
            <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={18} strokeWidth={1.4} />
            </button>
            <button className="icon-button action-with-count" onClick={() => setLocation("/account")} aria-label="Account">
              <UserRound size={18} strokeWidth={1.4} />
            </button>
            <button className="icon-button action-with-count" onClick={() => setLocation("/wishlist")} aria-label={`Wishlist, ${wishlist.length} saved items`}>
              <Heart size={18} strokeWidth={1.4} fill={wishlist.length > 0 ? "currentColor" : "none"} />
              {wishlist.length > 0 && <span className="action-count">{wishlist.length}</span>}
            </button>
            <button className="icon-button action-with-count" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cartCount} items`}>
              <ShoppingBag size={18} strokeWidth={1.4} />
              {cartCount > 0 && <span className="action-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

const FORM_ENDPOINT = "https://formspree.io/f/mwlbonnp";

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("_gotcha")) return;
    setBusy(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ email, _subject: "New newsletter sign-up · Atelier Noir", form_type: "Atelier Noir newsletter" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDone(true);
      setEmail("");
      toast.success("Thank you. You are on the list.");
    } catch {
      toast.error("We could not subscribe you just now. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  if (done) return <p className="newsletter-done">Thank you. You are on the list.</p>;
  return (
    <form className="newsletter-form" onSubmit={submit}>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
      <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" autoComplete="email" />
      <button type="submit" disabled={busy} aria-label="Subscribe"><ArrowUpRight size={18} strokeWidth={1.4} /></button>
    </form>
  );
}

function Footer() {
  const [, setLocation] = useLocation();
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="monogram large">AN</span>
          <p>A quiet wardrobe and objects edit for people who buy fewer, better things.</p>
        </div>
        <div className="newsletter-block">
          <span className="eyebrow">The dispatch</span>
          <h3>Notes on objects, places and the lives we give them.</h3>
          <NewsletterForm />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Atelier Noir</span>
        <div className="footer-links">
          <button onClick={() => setLocation("/account")}>Account</button>
          <button onClick={() => setLocation("/orders")}>Orders</button>
          <button onClick={() => toast("Shipping to Europe, UK, US and more.")}>Shipping</button>
          <button onClick={() => toast("This is a demonstration storefront. Contact details will appear here once the store goes live.")}>Contact</button>
        </div>
        <span>EU / EN / EUR</span>
      </div>
    </footer>
  );
}

function Shell({ children, cartOpen, setCartOpen, searchOpen, setSearchOpen }: ShellProps) {
  return (
    <div className="site-shell">
      <Header setCartOpen={setCartOpen} setSearchOpen={setSearchOpen} />
      {children}
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [, setLocation] = useLocation();
  const { toggleWishlist, isWishlisted, addToCart } = useStore();
  const saved = isWishlisted(product.id);

  const handleQuickAdd = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (product.sizes?.length) {
      setLocation(`/product/${product.slug}`);
      return;
    }
    addToCart(product);
    toast.success(`${product.name} added to your bag`);
  };

  return (
    <article className="product-card">
      <button className="product-image-wrap" onClick={() => setLocation(`/product/${product.slug}`)} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-index">{product.id.replace("p-", "").padStart(2, "0")}</span>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <span className="quick-view">View piece <ArrowUpRight size={14} strokeWidth={1.4} /></span>
      </button>
      <div className="product-meta">
        <div>
          <span className="product-category">{product.category} / {product.subcategory}</span>
          <button className="product-name" onClick={() => setLocation(`/product/${product.slug}`)}>{product.name}</button>
        </div>
        <button className={`heart-button ${saved ? "is-saved" : ""}`} onClick={() => { toggleWishlist(product.id); toast(saved ? "Removed from wishlist" : "Saved to wishlist"); }} aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}>
          <Heart size={17} strokeWidth={1.35} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-footer">
        <span>{formatPrice(product.price)}</span>
        <button className="quick-add" onClick={handleQuickAdd}>{product.sizes?.length ? "Select size" : "Add to bag"}</button>
      </div>
    </article>
  );
}

function EditorialHero() {
  const [, setLocation] = useLocation();
  return (
    <section className="hero">
      <div className="hero-image">
        <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=90" alt="Model wearing a sculptural oatmeal coat" />
        <span className="hero-credit">FW / 26 — Study I</span>
      </div>
      <div className="hero-copy">
        <div className="hero-copy-top"><span className="eyebrow">A considered edit</span><span className="hero-number">01 / 04</span></div>
        <div>
          <h1>Objects<br /><em>with a longer life.</em></h1>
          <p>Clothing, accessories and home objects made with intention, selected for the way they settle into a life.</p>
          <button className="text-link dark" onClick={() => setLocation("/shop")}>Explore the collection <ArrowUpRight size={16} strokeWidth={1.35} /></button>
        </div>
        <div className="hero-copy-bottom"><span>New season / 2026</span><span>Scroll to discover</span></div>
      </div>
    </section>
  );
}

function CategoryRail() {
  const [, setLocation] = useLocation();
  return (
    <section className="category-rail content-section">
      <div className="section-heading"><span className="eyebrow">The collection</span><span className="section-note">01 — 03</span></div>
      <div className="category-grid">
        {categories.map((category, index) => (
          <button key={category.label} className="category-card" onClick={() => setLocation(`/category/${category.label}`)}>
            <img src={category.image} alt={`${category.label} collection`} loading="lazy" />
            <span className="category-overlay"><span className="category-number">0{index + 1}</span><span><strong>{category.label}</strong><small>{category.note}</small></span><ArrowUpRight size={19} strokeWidth={1.3} /></span>
          </button>
        ))}
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story-section" id="journal">
      <div className="story-image"><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1500&q=88" alt="Editorial portrait in deep graphite tones" loading="lazy" /></div>
      <div className="story-copy"><span className="eyebrow">Our point of view</span><h2>Fewer, better<br /><em>things.</em></h2><p>Atelier Noir is a wardrobe and objects edit rooted in material, proportion and the pleasure of keeping something for a long time. We work with makers who believe the details are the point.</p><button className="text-link" onClick={() => toast("The Atelier journal is coming soon.")}>Read the journal <ArrowUpRight size={16} strokeWidth={1.35} /></button><span className="story-mark">AN / 26</span></div>
    </section>
  );
}

function HomePage() {
  const [, setLocation] = useLocation();
  return (
    <main>
      <EditorialHero />
      <section className="featured-section content-section">
        <div className="section-heading"><div><span className="eyebrow">The latest arrivals</span><h2>New in</h2></div><button className="text-link" onClick={() => setLocation("/shop")}>View all pieces <ArrowUpRight size={16} strokeWidth={1.35} /></button></div>
        <div className="product-grid featured-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <CategoryRail />
      <StorySection />
      <section className="quote-section"><span className="eyebrow">A note from the studio</span><blockquote>“The luxury is in the edit.”</blockquote><span>— Atelier Noir, Paris / Copenhagen</span></section>
    </main>
  );
}

function ShopPage({ category }: { category?: Category }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeSubcategory, setActiveSubcategory] = useState("All");
  const [, setLocation] = useLocation();
  const subcategories = ["All", ...Array.from(new Set(products.filter((product) => !category || product.category === category).map((product) => product.subcategory)))];

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim();
    const filtered = products.filter((product) => {
      const matchesCategory = !category || product.category === category;
      const matchesSubcategory = activeSubcategory === "All" || product.subcategory === activeSubcategory;
      const matchesSearch = !normalizedSearch || [product.name, product.category, product.subcategory, product.colour, product.description].join(" ").toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSubcategory && matchesSearch;
    });
    return [...filtered].sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : sort === "name" ? a.name.localeCompare(b.name) : a.id.localeCompare(b.id));
  }, [activeSubcategory, category, search, sort]);

  return (
    <main className="shop-page content-section">
      <div className="shop-intro"><div><span className="eyebrow">{category ? `${category} collection` : "The complete edit"}</span><h1>{category || "All pieces"}</h1></div><p>{category ? categories.find((item) => item.label === category)?.note : "Clothing, accessories and objects selected for a considered life."}</p></div>
      <div className="shop-toolbar">
        <button className="filter-toggle" onClick={() => setFilterOpen((open) => !open)}><SlidersHorizontal size={16} strokeWidth={1.35} /> Filters <span>{visibleProducts.length}</span></button>
        <div className="subcategory-tabs">{subcategories.map((item) => <button key={item} className={activeSubcategory === item ? "active" : ""} onClick={() => setActiveSubcategory(item)}>{item}</button>)}</div>
        <div className="shop-sort"><label htmlFor="sort">Sort by</label><select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select><ChevronDown size={14} strokeWidth={1.35} /></div>
      </div>
      <div className={`shop-filter-panel ${filterOpen ? "is-open" : ""}`}><label htmlFor="catalog-search">Search the edit<input id="catalog-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try “wool”, “bag” or “objects”" /></label><span>Showing {visibleProducts.length} of {products.filter((product) => !category || product.category === category).length} pieces</span></div>
      {visibleProducts.length ? <div className="product-grid shop-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><span className="eyebrow">No results</span><h2>Nothing in this edit yet.</h2><p>Try a different search term or clear your filters.</p><button className="outlined-button" onClick={() => { setSearch(""); setActiveSubcategory("All"); }}>Clear filters</button></div>}
      <div className="shop-footer-note"><span>Small quantities / considered production</span><span>Free delivery over €250</span><button onClick={() => setLocation("/account")}>Need help choosing? <ArrowUpRight size={14} strokeWidth={1.3} /></button></div>
    </main>
  );
}

function ProductPage() {
  const [, params] = useRoute<{ slug: string }>("/product/:slug");
  const product = params ? getProduct(params.slug) : undefined;
  const [, setLocation] = useLocation();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "");
  if (!product) return <main className="empty-state page-empty"><span className="eyebrow">404</span><h1>Piece not found.</h1><button className="outlined-button" onClick={() => setLocation("/shop")}>Back to the collection</button></main>;
  const saved = isWishlisted(product.id);
  const images = [product.image, product.secondaryImage];
  const handleAdd = () => {
    if (product.sizes?.length && !selectedSize) { toast.error("Please select a size"); return; }
    addToCart(product, selectedSize || undefined);
    toast.success(`${product.name} added to your bag`);
  };

  return (
    <main className="product-page">
      <div className="product-gallery"><div className="product-main-image"><img src={images[selectedImage]} alt={product.name} /></div><div className="product-thumbs">{images.map((image, index) => <button key={image} className={selectedImage === index ? "active" : ""} onClick={() => setSelectedImage(index)}><img src={image} alt={`${product.name} view ${index + 1}`} /></button>)}</div></div>
      <div className="product-detail"><button className="back-link" onClick={() => setLocation("/shop")}><ArrowLeft size={15} strokeWidth={1.3} /> Back to collection</button><div className="product-detail-heading"><div><span className="product-category">{product.category} / {product.subcategory}</span><h1>{product.name}</h1></div><button className={`heart-button detail-heart ${saved ? "is-saved" : ""}`} onClick={() => { toggleWishlist(product.id); toast(saved ? "Removed from wishlist" : "Saved to wishlist"); }} aria-label="Save product"><Heart size={20} strokeWidth={1.3} fill={saved ? "currentColor" : "none"} /></button></div><span className="detail-price">{formatPrice(product.price)}</span><p className="detail-description">{product.description}</p>{product.sizes && <div className="size-selector"><div><span className="eyebrow">Select size</span><button className="size-guide" onClick={() => toast("Our fit notes are available at care@ateliernoir.example")}>Size guide</button></div><div className="size-options">{product.sizes.map((size) => <button key={size} className={selectedSize === size ? "active" : ""} onClick={() => setSelectedSize(size)}>{size}</button>)}</div></div>}<button className="add-button" onClick={handleAdd}>Add to bag <span>{formatPrice(product.price)}</span></button><div className="product-promises"><span><Package size={17} strokeWidth={1.25} /> Complimentary delivery over €250</span><span><Check size={17} strokeWidth={1.25} /> Easy returns within 30 days</span></div><div className="detail-accordions"><details open><summary>Details <Plus size={15} strokeWidth={1.35} /></summary><ul>{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></details><details><summary>Care <Plus size={15} strokeWidth={1.35} /></summary><p>Care instructions are included with every piece. For help choosing the right care routine, contact our studio.</p></details><details><summary>Delivery & returns <Plus size={15} strokeWidth={1.35} /></summary><p>Orders ship within 1–2 business days. Returns are complimentary within 30 days of delivery.</p></details></div></div>
    </main>
  );
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [, setLocation] = useLocation();
  const { cart, cartTotal, updateQuantity, removeFromCart } = useStore();
  if (!open) return null;
  return <div className="overlay-root"><button className="overlay-backdrop" onClick={onClose} aria-label="Close shopping bag" /><aside className="cart-drawer" aria-label="Shopping bag"><div className="drawer-header"><div><span className="eyebrow">Your bag</span><h2>{cart.length ? `${cart.reduce((sum, line) => sum + line.quantity, 0)} pieces` : "Nothing here yet"}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close bag"><X size={19} strokeWidth={1.35} /></button></div>{cart.length ? <><div className="cart-lines">{cart.map((line) => <div className="cart-line" key={`${line.product.id}-${line.size}`}><img src={line.product.image} alt={line.product.name} /><div className="cart-line-info"><div><span className="product-category">{line.product.category}</span><h3>{line.product.name}</h3>{line.size && <span className="cart-size">Size {line.size}</span>}</div><strong>{formatPrice(line.product.price * line.quantity)}</strong><div className="cart-line-controls"><div className="quantity-control"><button onClick={() => updateQuantity(line.product.id, line.quantity - 1, line.size)} aria-label="Decrease quantity"><Minus size={12} /></button><span>{line.quantity}</span><button onClick={() => updateQuantity(line.product.id, line.quantity + 1, line.size)} aria-label="Increase quantity"><Plus size={12} /></button></div><button className="remove-button" onClick={() => removeFromCart(line.product.id, line.size)}><Trash2 size={13} strokeWidth={1.3} /> Remove</button></div></div></div>)}</div><div className="drawer-summary"><div><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div><p>Taxes and delivery calculated at checkout.</p><button className="add-button" onClick={() => { onClose(); setLocation("/checkout"); }}>Checkout <span>{formatPrice(cartTotal)}</span></button><button className="continue-button" onClick={onClose}>Continue shopping</button></div></> : <div className="drawer-empty"><ShoppingBag size={31} strokeWidth={1.1} /><p>Your bag is waiting for something considered.</p><button className="outlined-button" onClick={() => { onClose(); setLocation("/shop"); }}>Explore the collection</button></div>}</aside></div>;
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const matches = products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
  if (!open) return null;
  return <div className="search-overlay"><div className="search-overlay-header"><span className="wordmark"><span className="monogram">AN</span><span>Atelier Noir</span></span><button className="icon-button" onClick={onClose} aria-label="Close search"><X size={20} strokeWidth={1.35} /></button></div><div className="search-form-wrap"><span className="eyebrow">Search the edit</span><div className="search-input-wrap"><Search size={25} strokeWidth={1.15} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What are you looking for?" /><button onClick={() => setQuery("")} aria-label="Clear search"><X size={17} strokeWidth={1.3} /></button></div><div className="search-results">{query ? matches.map((product) => <button key={product.id} onClick={() => { onClose(); setLocation(`/product/${product.slug}`); }}><img src={product.image} alt="" /><span><small>{product.category} / {product.subcategory}</small><strong>{product.name}</strong></span><span>{formatPrice(product.price)}</span><ArrowUpRight size={16} strokeWidth={1.25} /></button>) : <div className="search-suggestions"><span className="eyebrow">Popular searches</span><div><button onClick={() => setQuery("coat")}>The Column Coat</button><button onClick={() => setQuery("objects")}>Objects</button><button onClick={() => setQuery("linen")}>Linen</button></div></div>}</div></div></div>;
}

function AccountPage() {
  const [, setLocation] = useLocation();
  return <main className="account-page content-section"><div className="account-intro"><span className="eyebrow">Atelier Noir account</span><h1>Make it yours.</h1><p>Save your edit, follow your orders and keep your details ready for the next considered purchase.</p><button className="add-button" onClick={() => toast("Sign in is ready to connect to your preferred authentication provider.")}>Sign in / create account <ArrowUpRight size={16} strokeWidth={1.3} /></button></div><div className="account-panels"><div className="account-panel"><UserRound size={22} strokeWidth={1.2} /><h3>Personal details</h3><p>Sign in to manage your saved address, payment methods and preferences.</p><button className="text-link" onClick={() => toast("Sign in is ready to connect.")}>Sign in <ArrowUpRight size={15} strokeWidth={1.3} /></button></div><div className="account-panel"><Package size={22} strokeWidth={1.2} /><h3>Order history</h3><p>Track current deliveries and revisit the pieces you have made your own.</p><button className="text-link" onClick={() => setLocation("/orders")}>View orders <ArrowUpRight size={15} strokeWidth={1.3} /></button></div><div className="account-panel"><Heart size={22} strokeWidth={1.2} /><h3>Your wishlist</h3><p>Keep the pieces you are considering close. Your wishlist is saved on this device.</p><button className="text-link" onClick={() => setLocation("/wishlist")}>View wishlist <ArrowUpRight size={15} strokeWidth={1.3} /></button></div></div></main>;
}

function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = products.filter((product) => wishlist.includes(product.id));
  return <main className="shop-page content-section"><div className="shop-intro"><div><span className="eyebrow">Saved for later</span><h1>Wishlist</h1></div><p>{savedProducts.length ? `${savedProducts.length} pieces waiting in the wings.` : "Keep the pieces you are considering close."}</p></div>{savedProducts.length ? <div className="product-grid shop-grid">{savedProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><Heart size={30} strokeWidth={1.1} /><h2>Your wishlist is quiet.</h2><p>Tap the heart on any piece to save it here.</p><Link href="/shop" className="outlined-button">Explore the collection</Link></div>}</main>;
}

function OrdersPage() {
  return <main className="account-page content-section"><div className="account-intro compact"><span className="eyebrow">Atelier Noir account</span><h1>Orders</h1><p>Sign in to view your complete order history and delivery updates.</p></div><div className="order-card"><div className="order-card-header"><div><span className="eyebrow">Sample order</span><h3>ON—1049</h3></div><span className="order-status">Ready to ship</span></div><div className="order-card-body"><div><span>Placed</span><strong>12 December 2026</strong></div><div><span>Delivery to</span><strong>Paris, France</strong></div><div><span>Total</span><strong>€890</strong></div><button className="text-link" onClick={() => toast("A sign-in connection will unlock live order tracking.")}>View details <ArrowUpRight size={15} strokeWidth={1.3} /></button></div></div><div className="sign-in-note"><span>Have an existing order?</span><button className="outlined-button" onClick={() => toast("Sign in is ready to connect to your preferred authentication provider.")}>Sign in to continue</button></div></main>;
}

function CheckoutPage() {
  const [, setLocation] = useLocation();
  const { cart, cartTotal, clearCart } = useStore();
  const [placed, setPlaced] = useState(false);
  if (placed) return <main className="checkout-page content-section checkout-success"><div className="success-mark"><Check size={28} strokeWidth={1.25} /></div><span className="eyebrow">Demo order complete</span><h1>Thank you for choosing well.</h1><p>This is a demonstration checkout. No payment was taken, no order was placed and no email was sent.</p><button className="add-button" onClick={() => setLocation("/shop")}>Continue shopping <ArrowUpRight size={16} strokeWidth={1.3} /></button></main>;
  if (!cart.length) return <main className="empty-state page-empty"><ShoppingBag size={30} strokeWidth={1.1} /><h1>Your bag is empty.</h1><p>Add a piece before entering checkout.</p><button className="outlined-button" onClick={() => setLocation("/shop")}>Return to the collection</button></main>;
  return <main className="checkout-page content-section"><div className="checkout-heading"><button className="back-link" onClick={() => setLocation("/shop")}><ArrowLeft size={15} strokeWidth={1.3} /> Continue shopping</button><span className="eyebrow">Demo checkout</span><h1>Complete your order.</h1><div className="checkout-steps"><span className="active">01 Delivery</span><span>02 Payment</span><span>03 Confirmation</span></div></div><div className="checkout-layout"><form className="checkout-form" onSubmit={(event) => { event.preventDefault(); clearCart(); setPlaced(true); }}><section><div className="form-section-heading"><span className="eyebrow">01</span><h2>Delivery details</h2></div><div className="form-grid"><label>First name<input required placeholder="Amélie" /></label><label>Last name<input required placeholder="Martin" /></label><label className="full">Email address<input required type="email" placeholder="you@example.com" /></label><label className="full">Address<input required placeholder="12 Rue du Bac" /></label><label>City<input required placeholder="Paris" /></label><label>Postal code<input required placeholder="75007" /></label><label className="full">Country<select defaultValue="France"><option>France</option><option>United Kingdom</option><option>United States</option><option>Germany</option><option>Other</option></select></label></div></section><section><div className="form-section-heading"><span className="eyebrow">02</span><h2>Payment</h2></div><div className="payment-ready"><CreditCard size={19} strokeWidth={1.25} /><div><strong>Card payment</strong><span>Demo store: no card is charged and no order is placed</span></div><span className="payment-badge">Demo</span></div><label className="checkbox-line"><input type="checkbox" required /> <span>I agree to the terms of sale and returns policy.</span></label></section><button className="add-button checkout-submit" type="submit">Place order <span>{formatPrice(cartTotal)}</span></button></form><aside className="checkout-summary"><span className="eyebrow">Your order</span><div className="checkout-lines">{cart.map((line) => <div key={`${line.product.id}-${line.size}`}><img src={line.product.image} alt={line.product.name} /><div><strong>{line.product.name}</strong><span>{line.size ? `Size ${line.size} · ` : ""}Qty {line.quantity}</span></div><b>{formatPrice(line.product.price * line.quantity)}</b></div>)}</div><div className="summary-total"><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong><span>Delivery</span><strong>{cartTotal >= 250 ? "Complimentary" : "€15"}</strong><hr /><span>Total</span><strong>{formatPrice(cartTotal + (cartTotal >= 250 ? 0 : 15))}</strong></div></aside></div></main>;
}

export default function Storefront({ view = "home", category }: { view?: View; category?: Category }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return <Shell cartOpen={cartOpen} setCartOpen={setCartOpen} searchOpen={searchOpen} setSearchOpen={setSearchOpen}>{view === "home" ? <HomePage /> : <ShopPage category={category} />}</Shell>;
}

export function ProductRoute() { return <RouteShell><ProductPage /></RouteShell>; }
export function AccountRoute() { return <RouteShell><AccountPage /></RouteShell>; }
export function WishlistRoute() { return <RouteShell><WishlistPage /></RouteShell>; }
export function OrdersRoute() { return <RouteShell><OrdersPage /></RouteShell>; }
export function CheckoutRoute() { return <RouteShell><CheckoutPage /></RouteShell>; }

function RouteShell({ children }: { children: React.ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  return <Shell cartOpen={cartOpen} setCartOpen={setCartOpen} searchOpen={searchOpen} setSearchOpen={setSearchOpen}>{children}</Shell>;
}
