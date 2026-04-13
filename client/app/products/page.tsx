"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, Loader2, ChevronRight, X } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import { useGetProducts } from "@/hooks/useGetProducts"; // Jo hook humne pehle banaya tha
import { useInView } from "react-intersection-observer";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { ref: observerRef, inView } = useInView({
    threshold: 0.1,
    rootMargin: "200px",
  });

  // Backend integration using our custom hook
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
    refetch
  } = useGetProducts({
    // Agar "All" select hai to backend ko category mat bhejo
    category: selectedCategory === "All" ? undefined : selectedCategory.toLowerCase(),
    search: searchQuery,
    limit: 12
  });

  // Intersection Observer trigger
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Flatten the pages array from TanStack Query for the grid
  const allProducts = data?.pages.flatMap((page) => page.data) || [];

  const categories = ["All", "Sneakers", "Apparel", "Accessories", "Limited Edition", "Luxury"];

  return (
    <div className="min-h-screen bg-background pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* --- Page Header --- */}
        <div className="mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted mb-4">
            Home <ChevronRight size={12} /> Catalog
          </div>
          <h1 className="h1 md:text-6xl uppercase tracking-tighter">
            Latest <span className="text-primary">Arrivals</span>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* --- Sidebar Filters --- */}
          <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-32">
            <div className="card space-y-8">
              {/* Search */}
              <div>
                <label className="form-label flex items-center gap-2 uppercase tracking-wider">
                  <Search size={14} /> Search
                </label>
                <div className="input-wrapper">
                  <Search className="input-icon" size={16} />
                  <input
                    type="text"
                    placeholder="Find sneakers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-with-icon"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-destructive"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div className="h-px bg-border" />

              {/* Category Filter */}
              <div>
                <label className="form-label flex items-center gap-2 uppercase tracking-wider">
                  <SlidersHorizontal size={14} /> Categories
                </label>
                <div className="flex flex-col gap-2 mt-4">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-left px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${selectedCategory === cat
                        ? 'bg-primary text-primary-foreground shadow-md translate-x-1'
                        : 'text-text-muted hover:bg-background hover:text-text-main'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* --- Product Grid --- */}
          <main className="flex-1 w-full">
            {status === 'pending' ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-primary" size={40} />
              </div>
            ) : allProducts.length === 0 ? (
              <div className="card flex flex-col items-center justify-center p-20 text-center border-dashed">
                <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-6">
                  <Search className="text-text-muted" size={32} />
                </div>
                <h3 className="h3 mb-2">No sneakers found</h3>
                <p className="subheading mb-8">Try adjusting your filters or search query.</p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                  className="btn-primary"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {allProducts.map(product => (
                  <Link href={`/product/${product.id}`} key={product.id} className="group transition-transform hover:-translate-y-1">
                    <ProductCard item={product} />
                  </Link>
                ))}
              </div>
            )}

            {/* --- Intersection Observer Target --- */}
            <div ref={observerRef} className="mt-16 w-full flex flex-col items-center justify-center py-10 border-t border-border">
              {isFetchingNextPage ? (
                <div className="flex items-center gap-3 text-primary animate-pulse">
                  <Loader2 className="animate-spin" size={24} />
                  <span className="text-sm font-bold uppercase tracking-widest">Fetching more drops...</span>
                </div>
              ) : (
                !hasNextPage && allProducts.length > 0 && (
                  <div className="text-text-muted text-xs font-bold uppercase tracking-[0.3em]">
                    End of Collection
                  </div>
                )
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}