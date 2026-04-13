"use client";

import Link from "next/link";
import { Search, ShoppingBag, User, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">

        {/* Logo - Using your .h3 class */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
            <ShoppingBag size={18} className="text-white" />
          </div>
          <span className="h3 !mb-0 tracking-tighter">Nest.</span>
        </Link>

        {/* Navigation - Using your .body-text class */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/products" className="body-text font-semibold hover:text-primary transition-colors">Catalog</Link>
          <Link href="/collections" className="body-text font-semibold hover:text-primary transition-colors">Collections</Link>
          <Link href="/sale" className="body-text font-semibold text-destructive hover:opacity-80 transition-colors">Sale</Link>
        </nav>

        {/* Search Bar - Using your .input-field class */}
        <div className="hidden lg:block flex-1 max-w-md">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for items..."
              className="input-field py-1.5"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2 text-text-muted hover:text-primary transition-colors">
            <User size={20} />
          </button>

          <div className="h-6 w-px bg-border mx-1"></div>

          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="body-text hidden sm:block">
                <LayoutDashboard size={18} />
              </Link>
              <button onClick={logout} className="btn-outline !py-1.5">
                <LogOut size={16} className="mr-2" /> Exit
              </button>
            </div>
          ) : (
            <Link href="/signin" className="btn-primary !py-1.5">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}