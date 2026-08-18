import React, { useState } from 'react';
import { ShoppingBag, Heart, Search, User, ShieldCheck, Code, Sparkles, Shirt, X, Menu } from 'lucide-react';
import { UserProfile, CartItem, WishlistItem } from '../types';

interface NavbarProps {
  currentView: 'shop' | 'tryon' | 'tracking' | 'admin' | 'specs';
  setCurrentView: (view: 'shop' | 'tryon' | 'tracking' | 'admin' | 'specs') => void;
  cart: CartItem[];
  wishlist: WishlistItem[];
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  user: UserProfile | null;
  setIsAuthOpen: (open: boolean) => void;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  cart,
  wishlist,
  setIsCartOpen,
  setIsWishlistOpen,
  user,
  setIsAuthOpen,
  onLogout,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory
}) => {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categories = [
    { id: 'all', label: 'All Creations' },
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'outerwear', label: 'Outerwear' },
    { id: 'footwear', label: 'Footwear' },
    { id: 'accessories', label: 'Accessories' },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E8E4DC] transition-all">
      {/* Top Announcement Bar */}
      <div id="announcement-bar" className="bg-[#121214] text-[#EAE5D9] text-xs py-2 px-4 text-center tracking-widest uppercase font-medium flex items-center justify-between sm:justify-center relative">
        <span className="hidden sm:inline mr-2">✦</span>
        <span>Complimentary Global Express Delivery on orders over $150 &bull; Spring/Summer 2026 Live</span>
        <span className="hidden sm:inline ml-2">✦</span>
        <div className="sm:hidden">
          <span className="text-[10px] text-amber-300 ml-2 font-mono">SPRING20 (-20%)</span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Mobile Menu Toggle & Brand Logo */}
          <div className="flex items-center space-x-4">
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#1E1E24] hover:text-black focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <button
              id="brand-logo-btn"
              onClick={() => {
                setCurrentView('shop');
                setSelectedCategory('all');
              }}
              className="text-left group flex flex-col"
            >
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] font-semibold text-[#121214] uppercase group-hover:opacity-80 transition-opacity">
                MODERN FASHION STORE
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#78716C] uppercase -mt-0.5 font-sans font-medium">
                DATA ALCOTT SYSTEMS
              </span>
            </button>
          </div>

          {/* Center: Desktop Navigation Tabs & View Selectors */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              id="nav-tab-catalog"
              onClick={() => {
                setCurrentView('shop');
                setSelectedCategory('all');
              }}
              className={`text-sm tracking-widest uppercase font-medium transition-colors pb-1 border-b-2 ${
                currentView === 'shop'
                  ? 'text-[#121214] border-[#121214]'
                  : 'text-[#78716C] border-transparent hover:text-[#121214]'
              }`}
            >
              Storefront
            </button>

            <button
              id="nav-tab-tryon"
              onClick={() => setCurrentView('tryon')}
              className={`text-sm tracking-widest uppercase font-medium transition-colors flex items-center space-x-1.5 pb-1 border-b-2 ${
                currentView === 'tryon'
                  ? 'text-[#121214] border-[#121214]'
                  : 'text-[#78716C] border-transparent hover:text-[#121214]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Virtual Try-On</span>
            </button>

            <button
              id="nav-tab-tracking"
              onClick={() => setCurrentView('tracking')}
              className={`text-sm tracking-widest uppercase font-medium transition-colors pb-1 border-b-2 ${
                currentView === 'tracking'
                  ? 'text-[#121214] border-[#121214]'
                  : 'text-[#78716C] border-transparent hover:text-[#121214]'
              }`}
            >
              Order Tracking
            </button>

            {user?.role === 'ROLE_ADMIN' && (
              <button
                id="nav-tab-admin"
                onClick={() => setCurrentView('admin')}
                className={`text-sm tracking-widest uppercase font-medium transition-colors flex items-center space-x-1.5 pb-1 border-b-2 ${
                  currentView === 'admin'
                    ? 'text-indigo-900 border-indigo-900 font-semibold'
                    : 'text-[#78716C] border-transparent hover:text-indigo-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-indigo-700" />
                <span>Admin Suite</span>
              </button>
            )}

            <button
              id="nav-tab-backend-specs"
              onClick={() => setCurrentView('specs')}
              className={`text-xs tracking-wider uppercase font-mono px-2.5 py-1 rounded border transition-all flex items-center space-x-1.5 ${
                currentView === 'specs'
                  ? 'bg-[#121214] text-[#EAE5D9] border-[#121214]'
                  : 'bg-stone-100 text-[#57534E] border-stone-300 hover:bg-stone-200'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Spring / MySQL Docs</span>
            </button>
          </nav>

          {/* Right: Search, Wishlist, Cart & Profile */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            
            {/* Search Input / Expandable */}
            <div className="relative">
              {isSearchExpanded ? (
                <div className="flex items-center bg-white border border-[#D6D0C4] rounded-full px-3 py-1.5 shadow-sm">
                  <Search className="w-4 h-4 text-[#78716C] mr-2" />
                  <input
                    id="search-input-field"
                    type="text"
                    placeholder="Search silk, coats, sizes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="text-xs sm:text-sm bg-transparent outline-none w-32 sm:w-48 text-[#121214]"
                  />
                  <button
                    onClick={() => {
                      setIsSearchExpanded(false);
                      setSearchQuery('');
                    }}
                    className="text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  id="search-toggle-btn"
                  onClick={() => setIsSearchExpanded(true)}
                  className="p-2 text-[#1E1E24] hover:text-black hover:bg-stone-100 rounded-full transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              id="wishlist-btn"
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 text-[#1E1E24] hover:text-black hover:bg-stone-100 rounded-full transition-colors relative"
              aria-label="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span id="wishlist-badge-count" className="absolute top-1 right-1 bg-amber-700 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              id="cart-drawer-trigger-btn"
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-[#1E1E24] hover:text-black hover:bg-stone-100 rounded-full transition-colors relative"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span id="cart-badge-count" className="absolute top-1 right-1 bg-[#121214] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-pulse">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth */}
            <div className="relative">
              {user ? (
                <div className="relative">
                  <button
                    id="user-profile-menu-btn"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-stone-100 border border-stone-200 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#121214] text-white flex items-center justify-center text-xs font-semibold uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <span className="hidden md:inline text-xs font-medium text-[#121214] max-w-[90px] truncate">
                      {user.name.split(' ')[0]}
                    </span>
                  </button>

                  {isUserMenuOpen && (
                    <div id="user-dropdown-menu" className="absolute right-0 mt-2 w-56 bg-white border border-[#E8E4DC] rounded-xl shadow-xl py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-stone-100">
                        <p className="text-xs font-semibold text-[#121214]">{user.name}</p>
                        <p className="text-[11px] text-stone-500 truncate">{user.email}</p>
                        <span className="inline-block mt-1 text-[9px] uppercase tracking-wider font-mono px-2 py-0.5 rounded bg-stone-100 text-stone-700">
                          {user.role === 'ROLE_ADMIN' ? 'Administrator' : 'VIP Client'}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setCurrentView('tracking');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-stone-700 hover:bg-stone-50 transition-colors"
                      >
                        My Order History
                      </button>

                      {user.role === 'ROLE_ADMIN' && (
                        <button
                          onClick={() => {
                            setCurrentView('admin');
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-indigo-700 font-medium hover:bg-indigo-50 transition-colors flex items-center space-x-1.5"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Admin Console</span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          setCurrentView('specs');
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-stone-700 hover:bg-stone-50 transition-colors flex items-center space-x-1.5 font-mono"
                      >
                        <Code className="w-3.5 h-3.5" />
                        <span>Spring & MySQL Specs</span>
                      </button>

                      <div className="border-t border-stone-100 mt-1 pt-1">
                        <button
                          onClick={() => {
                            onLogout();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  id="login-modal-open-btn"
                  onClick={() => setIsAuthOpen(true)}
                  className="flex items-center space-x-1.5 text-xs uppercase tracking-wider font-medium px-3.5 py-1.5 rounded-full border border-stone-300 hover:border-black transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Category Sub-Bar (When viewing Storefront) */}
        {currentView === 'shop' && (
          <div id="category-subnav" className="flex items-center justify-start sm:justify-center space-x-6 py-2.5 overflow-x-auto no-scrollbar border-t border-[#EFECE6]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`cat-filter-tab-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs uppercase tracking-wider font-medium whitespace-nowrap transition-colors py-1 ${
                  selectedCategory === cat.id
                    ? 'text-[#121214] font-semibold border-b-2 border-[#121214]'
                    : 'text-[#78716C] hover:text-[#121214]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-white border-b border-[#E8E4DC] px-6 py-5 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setCurrentView('shop');
                setIsMobileMenuOpen(false);
              }}
              className={`p-3 rounded-lg text-left text-xs uppercase tracking-wider font-medium border ${
                currentView === 'shop' ? 'bg-[#121214] text-white border-[#121214]' : 'bg-stone-50 border-stone-200'
              }`}
            >
              Store Catalog
            </button>
            <button
              onClick={() => {
                setCurrentView('tryon');
                setIsMobileMenuOpen(false);
              }}
              className={`p-3 rounded-lg text-left text-xs uppercase tracking-wider font-medium border flex items-center space-x-1.5 ${
                currentView === 'tryon' ? 'bg-[#121214] text-white border-[#121214]' : 'bg-stone-50 border-stone-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Try-On Studio</span>
            </button>
            <button
              onClick={() => {
                setCurrentView('tracking');
                setIsMobileMenuOpen(false);
              }}
              className={`p-3 rounded-lg text-left text-xs uppercase tracking-wider font-medium border ${
                currentView === 'tracking' ? 'bg-[#121214] text-white border-[#121214]' : 'bg-stone-50 border-stone-200'
              }`}
            >
              Track Order
            </button>
            <button
              onClick={() => {
                setCurrentView('specs');
                setIsMobileMenuOpen(false);
              }}
              className={`p-3 rounded-lg text-left text-xs uppercase tracking-wider font-medium border font-mono ${
                currentView === 'specs' ? 'bg-[#121214] text-white border-[#121214]' : 'bg-stone-50 border-stone-200'
              }`}
            >
              Spring/MySQL
            </button>
          </div>

          {user?.role === 'ROLE_ADMIN' && (
            <button
              onClick={() => {
                setCurrentView('admin');
                setIsMobileMenuOpen(false);
              }}
              className="w-full p-3 rounded-lg text-xs uppercase tracking-wider font-medium bg-indigo-900 text-white flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Open Admin Dashboard</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
