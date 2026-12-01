
"use client";

import api from "@/axios/api";
import { useDispatch, useSelector } from "react-redux";
import { getCart, clearCart } from "@/redux/Slices/cartSlice";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Login from "@/components/login/page";
import Signup from "@/components/signup/page";
import { logout, checkAuth } from "@/redux/Slices/AuthSlice";
import DeliveryLocation from "../location/DeliveryLocation";
import { setShowLogin, setShowSignup } from "@/redux/Slices/uiSlice";

import {
  ShoppingCart,
  Search,
  UserRound,
  LogOut,
  ChevronDown,
  Leaf,
  Menu,
  Heart,
  X,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();

  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  const user = useSelector((state) => state.auth.user);

  const { showLogin, showSignup } = useSelector(
    (state) => state.ui
  );

  const store = useSelector((state) => state.store.selectedStore);
  const { items } = useSelector((state) => state.cart);

  // Search states
  const [searchQuery, setSearchQuery] = useState("");

  const [suggestions, setSuggestions] = useState({
    categories: [],
    products: [],
  });

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [noProductsFound, setNoProductsFound] = useState(false);

  // Close user dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close search suggestions on outside click
  useEffect(() => {
    const handleSearchClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleSearchClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleSearchClickOutside
      );
    };
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (showLogin || showSignup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showLogin, showSignup]);

  // Check login
  useEffect(() => {
    dispatch(checkAuth()).then((result) => {
      console.log("CheckAuth Result:", result);
    });
  }, [dispatch]);

  // Fetch cart only when user is logged in
  useEffect(() => {
    if (!user) {
      dispatch(clearCart());
      return;
    }

    if (!store?._id) {
      return;
    }

    dispatch(getCart());
  }, [user, store?._id, dispatch]);

  // Logout
  const handleLogout = async () => {
    try {
      const response = await api.post("/api/logout");

      if (response.data.status) {
        dispatch(logout());
        dispatch(clearCart());
        setShowDropdown(false);
        setMobileMenuOpen(false);
        router.push("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Search suggestions API with 300ms debounce
  useEffect(() => {
    const query = searchQuery.trim();

    if (query.length < 2 || !store?._id) {
      setSuggestions({
        categories: [],
        products: [],
      });

      setNoProductsFound(false);
      setSearchLoading(false);

      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);
        setNoProductsFound(false);

        const response = await api.get(
          "/inventory/search-suggestions",
          {
            params: {
              storeId: store._id,
              q: query,
            },
            signal: controller.signal,
          }
        );

        setSuggestions({
          categories: response.data.categories || [],
          products: response.data.products || [],
        });
      } catch (error) {
        if (error.name !== "CanceledError") {
          console.log("Search error:", error.message);

          setSuggestions({
            categories: [],
            products: [],
          });
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearchLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery, store?._id]);

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");

    setSuggestions({
      categories: [],
      products: [],
    });

    setShowSuggestions(false);
    setNoProductsFound(false);
  };

  // Product click
  const handleProductClick = (product) => {
    clearSearch();
    setMobileMenuOpen(false);

    router.push(`/products/${product.slug}`);
  };

  // Category click
  const handleCategoryClick = (category) => {
    clearSearch();
    setMobileMenuOpen(false);

    router.push(`/categories/${category.slug}`);
  };

  // Enter press
  const handleSearchSubmit = async (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    const query = searchQuery.trim();

    if (query.length < 2) return;

    if (!store?._id) {
      setNoProductsFound(true);
      setShowSuggestions(true);
      return;
    }

    try {
      setSearchLoading(true);
      setNoProductsFound(false);

      const response = await api.get(
        "/inventory/search-suggestions",
        {
          params: {
            storeId: store._id,
            q: query,
          },
        }
      );

      const products = response.data.products || [];

      if (products.length > 0) {
        handleProductClick(products[0]);
      } else {
        setSuggestions({
          categories: response.data.categories || [],
          products: [],
        });

        setNoProductsFound(true);
        setShowSuggestions(true);
      }
    } catch (error) {
      console.log("Search submit error:", error);

      setNoProductsFound(true);
      setShowSuggestions(true);
    } finally {
      setSearchLoading(false);
    }
  };

  // Navigation link classes
  const getNavLinkClass = (active) =>
    `flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
      active
        ? "bg-emerald-100 text-emerald-800"
        : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
    }`;

  return (
    <>
      {/* Login Modal */}
      {showLogin && (
        <Login
          setShowLogin={(value) => dispatch(setShowLogin(value))}
          setShowSignup={(value) => dispatch(setShowSignup(value))}
        />
      )}

      {/* Signup Modal */}
      {showSignup && (
        <Signup
          setShowLogin={(value) => dispatch(setShowLogin(value))}
          setShowSignup={(value) => dispatch(setShowSignup(value))}
        />
      )}

      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

        {/* Main Navbar */}
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 border-b border-emerald-100 px-3 py-3 sm:px-5 md:flex-nowrap md:gap-4 md:px-8 md:py-4">

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 sm:gap-2.5"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm sm:h-11 sm:w-11 sm:rounded-2xl">
              <Leaf size={23} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
                Quick<span className="text-emerald-600">Kart</span>
              </h1>

              <p className="hidden text-[11px] text-slate-500 min-[380px]:block">
                Freshness at your doorstep
              </p>
            </div>
          </Link>

          {/* Delivery Location - Tablet and Desktop */}
          <div className="hidden shrink-0 sm:block">
            <DeliveryLocation />
          </div>

          {/* Search Bar */}
          <div
            ref={searchRef}
            className="relative order-last flex w-full min-w-0 items-center rounded-xl border border-emerald-100 bg-emerald-50/50 p-1 transition focus-within:border-emerald-400 sm:rounded-2xl md:order-none md:flex-1"
          >
            <Search
              size={20}
              className="ml-2 shrink-0 text-emerald-700 sm:ml-3"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
                setNoProductsFound(false);
              }}
              onFocus={() => {
                if (searchQuery.trim().length >= 2) {
                  setShowSuggestions(true);
                }
              }}
              onKeyDown={handleSearchSubmit}
              placeholder="Search for groceries..."
              className="w-full min-w-0 bg-transparent px-2 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 sm:px-3"
            />

            {searchLoading && (
              <div className="mr-2 h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent sm:mr-3" />
            )}

            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="mr-2 text-slate-400 transition hover:text-slate-700"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}

            {/* Search Suggestions */}
            {showSuggestions && searchQuery.trim().length >= 2 && (
              <div className="absolute left-0 top-full z-[100] mt-2 max-h-[450px] w-full overflow-y-auto rounded-2xl border border-emerald-100 bg-white shadow-xl">

                {searchLoading ? (
                  <div className="p-5 text-center text-sm text-slate-500">
                    Searching...
                  </div>
                ) : noProductsFound ? (
                  <div className="p-6 text-center">
                    <Search
                      size={30}
                      className="mx-auto mb-2 text-slate-300"
                    />

                    <p className="font-semibold text-slate-700">
                      No products found
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      Try searching with another product name
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Categories */}
                    {suggestions.categories.length > 0 && (
                      <div className="p-3">
                        <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Categories
                        </p>

                        {suggestions.categories.map((category) => (
                          <button
                            type="button"
                            key={category._id}
                            onClick={() => handleCategoryClick(category)}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-emerald-50"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                              <Search
                                size={17}
                                className="text-emerald-700"
                              />
                            </div>

                            <span className="text-sm font-medium text-slate-700">
                              {category.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Products */}
                    {suggestions.products.length > 0 && (
                      <div className="border-t border-emerald-100 p-3">
                        <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Products
                        </p>

                        {suggestions.products.map((product) => (
                          <button
                            type="button"
                            key={product._id}
                            onClick={() => handleProductClick(product)}
                            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-emerald-50"
                          >
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-emerald-50">
                              <img
                                src={
                                  product.images?.[0]?.url ||
                                  product.variants?.[0]?.images?.[0]?.url ||
                                  "/placeholder.png"
                                }
                                alt={product.name}
                                className="h-full w-full object-cover"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-slate-800">
                                {product.name}
                              </p>

                              <p className="mt-1 text-xs text-slate-400">
                                {product.category?.name}
                              </p>
                            </div>

                            <Search
                              size={16}
                              className="shrink-0 text-emerald-600"
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    {!searchLoading &&
                      suggestions.products.length === 0 &&
                      suggestions.categories.length === 0 && (
                        <div className="p-5 text-center text-sm text-slate-500">
                          No suggestions found
                        </div>
                      )}
                  </>
                )}
              </div>
            )}
          </div>

          {/* Login / User Dropdown */}
          {user ? (
            <div className="relative shrink-0" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:h-10 sm:w-10"
                aria-label="User account"
              >
                {user?.firstName?.charAt(0).toUpperCase()}
              </button>

              {showDropdown && (
                <div className="absolute right-0 top-12 z-[100] w-[min(280px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-xl">

                  {/* User Information */}
                  <div className="border-b border-emerald-100 bg-emerald-50 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-lg font-semibold text-white">
                        {user?.firstName?.charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {user?.firstName} {user?.lastName}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2">
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        router.push("/profile");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-slate-800 transition hover:bg-emerald-50"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
                        <UserRound
                          size={18}
                          className="text-emerald-700"
                        />
                      </div>

                      <div className="text-left">
                        <p className="text-sm font-semibold">
                          My Profile
                        </p>
                        <p className="text-xs text-slate-500">
                          View your account details
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        router.push("/wishlist");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-slate-800 transition hover:bg-emerald-50"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
                        <Heart
                          size={18}
                          className="text-emerald-700"
                        />
                      </div>

                      <div className="text-left">
                        <p className="text-sm font-semibold">
                          My Wishlist
                        </p>
                        <p className="text-xs text-slate-500">
                          View your saved products
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-red-600 transition hover:bg-red-50"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
                        <LogOut size={18} />
                      </div>

                      <div className="text-left">
                        <p className="text-sm font-semibold">
                          Logout
                        </p>
                        <p className="text-xs text-red-400">
                          Sign out of your account
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => {
                dispatch(setShowLogin(true));
                setShowDropdown(false);
              }}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95 sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
            >
              <UserRound size={17} />
              <span>Login</span>
            </button>
          )}

          {/* Cart */}
          {user ? (
            <Link
              href="/cart"
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
            >
              <ShoppingCart size={19} />
              <span className="hidden min-[380px]:inline">
                Cart ({items.length})
              </span>
              <span className="min-[380px]:hidden">
                {items.length}
              </span>
            </Link>
          ) : (
            <button
              onClick={() => dispatch(setShowLogin(true))}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
            >
              <ShoppingCart size={19} />
              <span>Cart</span>
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-100 text-slate-700 transition hover:bg-emerald-50 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>

          {/* Mobile Delivery Location */}
          <div className="order-[-1] w-full sm:hidden">
            <DeliveryLocation />
          </div>
        </nav>

        {/* Desktop Navigation Links */}
        <div className="hidden border-b border-emerald-100 bg-emerald-50/60 md:block">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 md:gap-5 md:px-8">

            <Link
              href="/categories"
              className={getNavLinkClass(pathname.startsWith("/categories"))}
            >
              <Menu size={19} />
              All Categories
              <ChevronDown size={15} />
            </Link>

            <Link
              href="/"
              className={`border-b-2 px-4 py-4 text-sm font-semibold transition ${
                pathname === "/"
                  ? "border-emerald-600 text-emerald-700"
                  : "border-transparent text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
              }`}
            >
              Home
            </Link>

            <Link
              href="/products"
              className={`border-b-2 px-4 py-4 text-sm font-semibold transition ${
                pathname.startsWith("/products")
                  ? "border-emerald-600 text-emerald-700"
                  : "border-transparent text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
              }`}
            >
              All Products
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="border-b border-emerald-100 bg-white px-4 py-3 shadow-lg md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">

              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={getNavLinkClass(pathname === "/")}
              >
                Home
              </Link>

              <Link
                href="/categories"
                onClick={() => setMobileMenuOpen(false)}
                className={getNavLinkClass(
                  pathname.startsWith("/categories")
                )}
              >
                <Menu size={18} />
                All Categories
              </Link>

              <Link
                href="/products"
                onClick={() => setMobileMenuOpen(false)}
                className={getNavLinkClass(
                  pathname.startsWith("/products")
                )}
              >
                All Products
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
