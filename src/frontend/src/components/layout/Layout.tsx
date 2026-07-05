import { LoginModal } from "@/components/auth/LoginModal";
import { AIChatWidget } from "@/components/chat/AIChatWidget";
import { NotificationBell } from "@/components/ui/NotificationBell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ChevronDown,
  LogOut,
  Menu,
  Package,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/bulk-order", label: "Bulk Orders" },
  { to: "/about", label: "About Us" },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout, loginModalOpen, openLoginModal, closeLoginModal } =
    useAuthStore();
  const items = useCartStore((s) => s.items);
  const { identity, clear } = useInternetIdentity();
  const isAuthenticated = !!(identity || user);
  const cartCount = items.reduce((sum, i) => sum + i.quantityKg, 0);

  const handleLogout = () => {
    clear();
    logout();
    setUserMenuOpen(false);
    // Clear cart from localStorage on logout for security
    try {
      localStorage.removeItem("dhruv-monofil-cart");
    } catch {}
    toast.success("Signed out successfully");
  };

  // Close user menu when clicking outside
  const handlePageClick = () => {
    if (userMenuOpen) setUserMenuOpen(false);
  };

  const handleLoginModalChange = (open: boolean) => {
    if (!open) closeLoginModal();
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-background"
      onClick={handlePageClick}
      onKeyDown={
        handlePageClick as unknown as React.KeyboardEventHandler<HTMLDivElement>
      }
    >
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 flex-shrink-0"
              data-ocid="header.logo_link"
            >
              <div
                style={{ mixBlendMode: "multiply" }}
                className="flex flex-col leading-none"
              >
                <span className="font-display font-black text-xl tracking-tight text-foreground leading-none">
                  DHRUV MONOFIL
                </span>
                <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest leading-tight">
                  BY BRAHMANI CREATION
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-smooth rounded-md hover:bg-primary/5"
                  activeProps={{ className: "text-primary bg-primary/8" }}
                  data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}_link`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {isAuthenticated && <NotificationBell />}

              {/* Cart */}
              <Link to="/cart" data-ocid="header.cart_link">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="relative text-foreground/70 hover:text-primary transition-smooth"
                  aria-label="Shopping cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-4 min-w-4 p-0 flex items-center justify-center text-[10px] font-bold bg-primary text-primary-foreground border-0 rounded-full">
                      {cartCount > 99 ? "99+" : cartCount.toFixed(0)}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* User menu */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-foreground/70 hover:text-foreground hover:bg-muted/50 transition-smooth"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserMenuOpen((p) => !p);
                    }}
                    data-ocid="header.user_menu_button"
                  >
                    <User className="h-4 w-4" />
                    <span className="hidden sm:block max-w-24 truncate">
                      {user?.name || "Account"}
                    </span>
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {userMenuOpen && (
                    <div
                      className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-border bg-card shadow-elevated-lg z-50"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      <Link
                        to="/account"
                        className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-muted/50 rounded-t-lg transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                        data-ocid="header.account_link"
                      >
                        <Package className="h-4 w-4 text-muted-foreground" />
                        My Account
                      </Link>
                      <Link
                        to="/account/orders"
                        className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-muted/50 transition-colors"
                        onClick={() => setUserMenuOpen(false)}
                        data-ocid="header.orders_link"
                      >
                        <Package className="h-4 w-4 text-muted-foreground" />
                        My Orders
                      </Link>
                      <div className="border-t border-border" />
                      <button
                        type="button"
                        className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-destructive hover:bg-destructive/10 rounded-b-lg transition-colors"
                        onClick={handleLogout}
                        data-ocid="header.logout_button"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  className="bg-primary text-primary-foreground font-semibold hover:bg-primary/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    openLoginModal();
                  }}
                  data-ocid="header.login_button"
                >
                  Sign In
                </Button>
              )}

              {/* Mobile menu toggle */}
              <button
                type="button"
                className="md:hidden text-foreground/70 hover:text-foreground transition-colors p-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileOpen((p) => !p);
                }}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                data-ocid="header.mobile_menu_button"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2.5 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-md transition-smooth"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="container max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex flex-col leading-none mb-3">
                <span className="font-display font-black text-xl tracking-tight text-foreground">
                  DHRUV MONOFIL
                </span>
                <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
                  By Brahmani Creation
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                High-performance monofilament solutions engineered for technical
                textiles, filtration, and industrial applications.
              </p>
              <div className="mt-3 space-y-1">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground/70">
                    GSTI:
                  </span>{" "}
                  24AOTPD7444JZL
                </p>
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground/70">
                    Email:
                  </span>{" "}
                  <a
                    href="mailto:dhruvmonofil@gmail.com"
                    className="text-primary hover:underline"
                  >
                    dhruvmonofil@gmail.com
                  </a>
                </p>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-foreground mb-3">
                Navigation
              </h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-foreground mb-3">
                Legal
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/terms"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Dhruv Monofil by Brahmani
              Creation. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Global Login Modal — driven exclusively by store state */}
      <LoginModal open={loginModalOpen} onOpenChange={handleLoginModalChange} />

      {/* Floating AI chat widget — visible on all pages */}
      <AIChatWidget />
    </div>
  );
}
