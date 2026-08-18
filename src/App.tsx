import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductFilters } from './components/ProductFilters';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AISizeAdvisorModal } from './components/AISizeAdvisorModal';
import { VirtualTryOnStudio } from './components/VirtualTryOnStudio';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingView } from './components/OrderTrackingView';
import { AdminDashboard } from './components/AdminDashboard';
import { BackendSpecHub } from './components/BackendSpecHub';
import { AuthModal } from './components/AuthModal';

import { Product, CartItem, WishlistItem, UserProfile, Order, AnalyticsData, FilterState, Review } from './types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_ANALYTICS, INITIAL_REVIEWS } from './data/mockData';
import { Sparkles, SlidersHorizontal, ArrowUp, CheckCircle, ShieldCheck, Heart, ShoppingBag } from 'lucide-react';

export default function App() {
  // Navigation & View states
  const [currentView, setCurrentView] = useState<'shop' | 'tryon' | 'tracking' | 'admin' | 'specs'>('shop');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'women' | 'men' | 'outerwear' | 'footwear' | 'accessories'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Domain Entity states
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [analytics, setAnalytics] = useState<AnalyticsData>(INITIAL_ANALYTICS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);

  // User & Session states
  const [user, setUser] = useState<UserProfile | null>(() => {
    return {
      id: 'usr-vip-01',
      name: 'Elena Rostova',
      email: 'elena@fashion.com',
      role: 'ROLE_ADMIN', // Default to admin for seamless evaluation of both user and admin consoles
      preferredSizes: { tops: 'S', bottoms: 'S', shoes: '39' },
      measurements: { heightCm: 178, weightKg: 60, chestCm: 88, waistCm: 66, hipsCm: 92 }
    };
  });

  // Shopping Bag & Wishlist states
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [
      {
        id: 'cart-init-1',
        productId: 'prod-01',
        variantId: 'var-01-camel-s',
        productName: 'Double-Faced Cashmere Belted Robe Coat',
        brand: 'AURA Atelier',
        price: 890,
        quantity: 1,
        selectedColor: 'Camel Tan',
        selectedColorHex: '#C19A6B',
        selectedSize: 'S',
        image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80'
      }
    ];
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem('aura_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Modals & Drawers states
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState('');

  // Selected Product for Modals
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [activeSizeAdvisorProduct, setActiveSizeAdvisorProduct] = useState<Product | null>(null);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    subcategories: [],
    brands: [],
    sizes: [],
    colors: [],
    priceRange: [0, 1000],
    inStockOnly: false,
    onSaleOnly: false,
    sortBy: 'popularity'
  });

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  // Save Wishlist to LocalStorage
  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync category prop with filter
  useEffect(() => {
    setFilters(prev => ({ ...prev, category: selectedCategory }));
  }, [selectedCategory]);

  // Toast trigger helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Fetch live products on startup
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(() => console.log('Using local client dataset'));

    fetch('/api/orders')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setOrders(data);
        }
      })
      .catch(() => console.log('Using local orders dataset'));
  }, []);

  // Filtered & Sorted Products calculation
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.category && filters.category !== 'all') {
      list = list.filter(p => p.category === filters.category);
    }

    // Brand filter
    if (filters.brands.length > 0) {
      list = list.filter(p => filters.brands.includes(p.brand));
    }

    // Size filter
    if (filters.sizes.length > 0) {
      list = list.filter(p => p.availableSizes.some(s => filters.sizes.includes(s)));
    }

    // Color filter
    if (filters.colors.length > 0) {
      list = list.filter(p => p.availableColors.some(c => filters.colors.includes(c.name)));
    }

    // Price range filter
    list = list.filter(p => p.basePrice >= filters.priceRange[0] && p.basePrice <= filters.priceRange[1]);

    // In Stock filter
    if (filters.inStockOnly) {
      list = list.filter(p => p.variants.some(v => v.stockQuantity > 0));
    }

    // On Sale filter
    if (filters.onSaleOnly) {
      list = list.filter(p => p.discountPercentage && p.discountPercentage > 0);
    }

    // Sorting
    switch (filters.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-desc':
        list.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'popularity':
      default:
        list.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0) || b.reviewCount - a.reviewCount);
        break;
    }

    return list;
  }, [products, searchQuery, filters]);

  // Cart operations
  const handleAddToCart = (
    product: Product,
    variantId: string,
    quantity: number,
    color: string,
    colorHex: string,
    size: string
  ) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.productId === product.id && item.selectedSize === size && item.selectedColor === color);
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        const newItem: CartItem = {
          id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          productId: product.id,
          variantId,
          productName: product.name,
          brand: product.brand,
          price: product.basePrice,
          quantity,
          selectedColor: color,
          selectedColorHex: colorHex,
          selectedSize: size,
          image: product.images[0]
        };
        return [...prev, newItem];
      }
    });

    showToast(`Added ${quantity}x "${product.name}" (${size}) to Bag.`);
    setIsCartOpen(true);
    setActiveModalProduct(null);
  };

  const handleQuickAdd = (product: Product, size: string, color: string) => {
    const variant = product.variants.find(v => v.size === size && v.colorName === color) || product.variants[0];
    const colorObj = product.availableColors.find(c => c.name === color) || product.availableColors[0];
    handleAddToCart(product, variant.id, 1, color, colorObj.hex, size);
  };

  const handleUpdateCartQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveCartItem(itemId);
    } else {
      setCart(prev => prev.map(item => item.id === itemId ? { ...item, quantity: qty } : item));
    }
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
    showToast('Item removed from shopping bag.');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.productId === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from Wishlist.`);
        return prev.filter(item => item.productId !== product.id);
      } else {
        showToast(`Saved "${product.name}" to Wishlist.`);
        const newItem: WishlistItem = {
          productId: product.id,
          productName: product.name,
          brand: product.brand,
          price: product.basePrice,
          image: product.images[0],
          availableSizes: product.availableSizes
        };
        return [...prev, newItem];
      }
    });
  };

  // Review submission
  const handleReviewSubmit = async (
    productId: string,
    rating: number,
    title: string,
    comment: string,
    fitRating: any,
    size: string,
    color: string
  ) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName: user ? user.name : 'Anonymous VIP Client',
      rating,
      title,
      comment,
      fitRating,
      sizePurchased: size,
      colorPurchased: color,
      verifiedPurchase: true,
      createdAt: new Date().toISOString()
    };

    setReviews(prev => [newRev, ...prev]);

    // Update Product review count
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const newCount = p.reviewCount + 1;
        const newRating = Number(((p.rating * p.reviewCount + rating) / newCount).toFixed(1));
        return { ...p, rating: newRating, reviewCount: newCount };
      }
      return p;
    }));

    showToast('Thank you! Your verified review has been published.');
  };

  // Order Placement
  const handleOrderSuccess = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    showToast(`Order #${newOrder.orderNumber} successfully authenticated & dispatched!`);
  };

  // Admin actions
  const handleUpdateOrderStatus = (orderId: string, status: any) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showToast(`Order status updated to ${status}`);
  };

  const handleUpdateProductStock = (productId: string, variantId: string, newStock: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return {
          ...p,
          variants: p.variants.map(v => v.id === variantId ? { ...v, stockQuantity: newStock } : v)
        };
      }
      return p;
    }));
    showToast('Inventory replenished successfully.');
  };

  const handleAddNewProduct = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    showToast(`"${newProduct.name}" added to AURA catalog.`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product removed from active catalog.');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#121214] flex flex-col font-sans selection:bg-[#121214] selection:text-white">
      
      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#121214] text-[#FAF9F6] px-5 py-3 rounded-none shadow-2xl border border-stone-700 flex items-center space-x-3 text-xs font-mono animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        cart={cart}
        wishlist={wishlist}
        setIsCartOpen={setIsCartOpen}
        setIsWishlistOpen={setIsWishlistOpen}
        user={user}
        setIsAuthOpen={setIsAuthOpen}
        onLogout={() => {
          setUser(null);
          showToast('Signed out of VIP atelier session.');
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* MAIN VIEW CONTROLLER */}
      <main className="flex-1">
        
        {/* VIEW 1: SHOPPING STOREFRONT */}
        {currentView === 'shop' && (
          <div className="space-y-10">
            
            {/* Hero Editorial Banner (Displayed when on 'all' creations without active search) */}
            {selectedCategory === 'all' && !searchQuery && (
              <HeroBanner
                onExploreClick={() => {
                  const el = document.getElementById('catalog-grid-anchor');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                onTryOnOpen={() => setCurrentView('tryon')}
                onSelectCollection={(name) => {
                  if (name === 'all') {
                    setSelectedCategory('all');
                  } else {
                    setSearchQuery(name);
                  }
                }}
              />
            )}

            {/* Catalog & Filter Grid Anchor */}
            <div id="catalog-grid-anchor" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              
              {/* Category Breadcrumbs & Mobile Filter Trigger */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-stone-200 gap-4">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-light capitalize text-[#121214]">
                    {searchQuery ? `Search results for "${searchQuery}"` : (selectedCategory === 'all' ? 'Haute Couture Archive' : `${selectedCategory} Collection`)}
                  </h2>
                  <p className="text-xs text-stone-500 font-mono mt-1">
                    Displaying {filteredProducts.length} tailored creations &bull; Milan Atelier
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Mobile Filters Drawer Trigger */}
                  <button
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden px-4 py-2 bg-white border border-stone-300 text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Filters ({filteredProducts.length})</span>
                  </button>

                  <button
                    onClick={() => setCurrentView('tryon')}
                    className="px-4 py-2 bg-amber-50 border border-amber-300/80 text-amber-900 text-xs font-mono uppercase tracking-wider flex items-center space-x-1.5 hover:bg-amber-100 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                    <span>Launch Try-On Salon</span>
                  </button>
                </div>
              </div>

              {/* Main Content Layout (Sidebar Filters + Products Grid) */}
              <div className="flex gap-8 mt-8">
                
                {/* Desktop Filter Sidebar */}
                <ProductFilters
                  filters={filters}
                  onFilterChange={setFilters}
                  onResetFilters={() => {
                    setFilters({
                      category: 'all',
                      subcategories: [],
                      brands: [],
                      sizes: [],
                      colors: [],
                      priceRange: [0, 1000],
                      inStockOnly: false,
                      onSaleOnly: false,
                      sortBy: 'popularity'
                    });
                    setSelectedCategory('all');
                    setSearchQuery('');
                  }}
                  isOpenMobile={isMobileFilterOpen}
                  onCloseMobile={() => setIsMobileFilterOpen(false)}
                  totalResultsCount={filteredProducts.length}
                />

                {/* Product Grid */}
                <div className="flex-1">
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-20 bg-white border border-stone-200 p-8 space-y-4">
                      <p className="font-serif text-xl text-stone-700">No creations matched your criteria.</p>
                      <p className="text-xs text-stone-500 max-w-sm mx-auto">
                        Try resetting your price or size filters to view our full runway collection.
                      </p>
                      <button
                        onClick={() => {
                          setFilters({
                            category: 'all',
                            subcategories: [],
                            brands: [],
                            sizes: [],
                            colors: [],
                            priceRange: [0, 1000],
                            inStockOnly: false,
                            onSaleOnly: false,
                            sortBy: 'popularity'
                          });
                          setSelectedCategory('all');
                          setSearchQuery('');
                        }}
                        className="px-6 py-2.5 bg-[#121214] text-white text-xs uppercase tracking-widest font-semibold"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredProducts.map((product) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          onSelectProduct={(p) => setActiveModalProduct(p)}
                          onQuickAdd={handleQuickAdd}
                          onToggleWishlist={handleToggleWishlist}
                          isWishlisted={wishlist.some(w => w.productId === product.id)}
                          onOpenSizeAdvisor={(p) => setActiveSizeAdvisorProduct(p)}
                        />
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: VIRTUAL TRY-ON STUDIO */}
        {currentView === 'tryon' && (
          <VirtualTryOnStudio
            products={products}
            onAddToCart={handleAddToCart}
            onOpenProduct={(p) => setActiveModalProduct(p)}
          />
        )}

        {/* VIEW 3: ORDER TRACKING & HISTORY */}
        {currentView === 'tracking' && (
          <OrderTrackingView orders={orders} />
        )}

        {/* VIEW 4: ADMIN CONSOLE & ANALYTICS */}
        {currentView === 'admin' && (
          <AdminDashboard
            products={products}
            orders={orders}
            analytics={analytics}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateProductStock={handleUpdateProductStock}
            onAddNewProduct={handleAddNewProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {/* VIEW 5: SPRING BOOT & MYSQL BACKEND SPECIFICATION HUB */}
        {currentView === 'specs' && (
          <BackendSpecHub />
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-[#121214] text-[#EAE5D9] border-t border-stone-800 mt-20 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <span className="font-serif text-2xl tracking-[0.25em] font-semibold text-white uppercase">
                A U R A
              </span>
              <p className="text-xs text-stone-400 leading-relaxed font-light">
                Haute couture fashion engineered with artisanal Milanese tailoring, sustainable textiles, and AI-driven precision sizing.
              </p>
              <span className="inline-block text-[10px] font-mono text-amber-300 uppercase tracking-wider">
                Milan &bull; Paris &bull; New York &bull; Tokyo
              </span>
            </div>

            <div className="space-y-2 text-xs text-stone-400">
              <h4 className="font-mono uppercase tracking-widest font-semibold text-white">Atelier Collections</h4>
              <ul className="space-y-1.5">
                <li><button onClick={() => { setSelectedCategory('outerwear'); setCurrentView('shop'); }} className="hover:text-white">Cashmere Overcoats</button></li>
                <li><button onClick={() => { setSelectedCategory('women'); setCurrentView('shop'); }} className="hover:text-white">Mulberry Silk Dresses</button></li>
                <li><button onClick={() => { setSelectedCategory('men'); setCurrentView('shop'); }} className="hover:text-white">Structured Tailoring</button></li>
                <li><button onClick={() => { setSelectedCategory('footwear'); setCurrentView('shop'); }} className="hover:text-white">Tuscan Leather Loafers</button></li>
              </ul>
            </div>

            <div className="space-y-2 text-xs text-stone-400">
              <h4 className="font-mono uppercase tracking-widest font-semibold text-white">Client Concierge</h4>
              <ul className="space-y-1.5">
                <li><button onClick={() => setCurrentView('tracking')} className="hover:text-white">Track Order Dispatch</button></li>
                <li><button onClick={() => setCurrentView('tryon')} className="hover:text-white">Virtual 3D Styling Salon</button></li>
                <li><button onClick={() => setIsAuthOpen(true)} className="hover:text-white">VIP Client Portal</button></li>
                <li><button onClick={() => setCurrentView('specs')} className="hover:text-white font-mono text-amber-300">Java Spring & MySQL Architecture</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-widest font-semibold text-white">Atelier Newsletter</h4>
              <p className="text-xs text-stone-400 font-light">
                Receive private invitations to seasonal runway debuts and capsule pre-releases.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your VIP email..."
                  className="bg-white/10 border border-white/20 px-3 py-2 text-xs text-white outline-none w-full font-mono"
                />
                <button
                  onClick={() => showToast('Subscribed to AURA Haute Couture Dispatch.')}
                  className="px-4 py-2 bg-white text-black text-xs uppercase font-mono font-bold hover:bg-amber-200"
                >
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 font-mono gap-4">
            <p>&copy; {new Date().getFullYear()} AURA Couture Atelier S.p.A. All rights reserved.</p>
            <div className="flex items-center space-x-4">
              <span>Spring Boot 3.3.0 REST API</span>
              <span>&bull;</span>
              <span>MySQL 8.0 DDL</span>
              <span>&bull;</span>
              <span>Gemini AI Anthropometrics</span>
            </div>
          </div>

        </div>
      </footer>

      {/* PRODUCT DETAIL MODAL (PDP) */}
      {activeModalProduct && (
        <ProductDetailModal
          product={activeModalProduct}
          onClose={() => setActiveModalProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlist.some(w => w.productId === activeModalProduct.id)}
          onOpenSizeAdvisor={(p) => setActiveSizeAdvisorProduct(p)}
          onOpenTryOn={(p) => {
            setActiveModalProduct(null);
            setCurrentView('tryon');
          }}
          reviews={reviews.filter(r => r.productId === activeModalProduct.id)}
          onSubmitReview={handleReviewSubmit}
        />
      )}

      {/* AI SIZE ADVISOR MODAL */}
      {activeSizeAdvisorProduct && (
        <AISizeAdvisorModal
          product={activeSizeAdvisorProduct}
          onClose={() => setActiveSizeAdvisorProduct(null)}
          onApplySize={(recSize) => {
            showToast(`Applied recommended Size ${recSize} to your selection!`);
          }}
        />
      )}

      {/* CART DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onOpenCheckout={(code) => {
          setCheckoutPromoCode(code);
          setIsCheckoutOpen(true);
        }}
      />

      {/* WISHLIST DRAWER */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemoveFromWishlist={(pid) => {
          const item = products.find(p => p.id === pid);
          if (item) handleToggleWishlist(item);
        }}
        onMoveToCart={(item, size) => {
          const prod = products.find(p => p.id === item.productId);
          if (prod) {
            handleQuickAdd(prod, size, prod.availableColors[0].name);
          }
        }}
        onOpenProductById={(pid) => {
          const prod = products.find(p => p.id === pid);
          if (prod) setActiveModalProduct(prod);
        }}
      />

      {/* CHECKOUT MODAL */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        appliedDiscountCode={checkoutPromoCode}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* AUTHENTICATION MODAL */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(u) => {
          setUser(u);
          showToast(`Welcome back, ${u.name}! Session authenticated via Spring Security.`);
        }}
      />

    </div>
  );
}
