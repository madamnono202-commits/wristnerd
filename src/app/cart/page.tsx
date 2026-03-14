"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, ExternalLink, Zap } from "lucide-react";
import { products } from "@/data/products";

export default function DealsPage() {
  const dealsProducts = products.filter((p) => p.originalPrice);
  const allProducts = products;

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-primary-dark text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-warning" />
            <span className="text-sm font-ui text-warning">Hot Deals</span>
          </div>
          <h1 className="font-heading text-4xl font-bold">Today&apos;s Best Deals</h1>
          <p className="mt-2 text-white/60">Curated smartwatch deals from top retailers, updated daily by our AI.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {dealsProducts.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="h-5 w-5 text-warning" />
              <h2 className="font-heading text-2xl font-bold text-primary-dark">On Sale Now</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {dealsProducts.map((product) => {
                const discount = product.originalPrice
                  ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                  : 0;
                return (
                  <div key={product.id} className="rounded-2xl border border-card-border bg-white shadow-[0_4px_12px_var(--card-shadow)] overflow-hidden">
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-secondary-light uppercase tracking-wider">{product.brand}</span>
                        {discount > 0 && (
                          <span className="rounded-full bg-warning px-2.5 py-0.5 text-xs font-bold text-white">
                            -{discount}% OFF
                          </span>
                        )}
                      </div>
                      <Link href={`/shop/${product.id}`}>
                        <h3 className="font-heading text-lg font-semibold text-primary-dark hover:text-accent-blue transition-colors">{product.name}</h3>
                      </Link>
                      <p className="mt-1 text-sm text-secondary line-clamp-2">{product.shortDescription}</p>
                      <div className="mt-3 flex items-center gap-2">
                        <span className="font-heading text-2xl font-bold text-primary-dark">${product.price}</span>
                        <span className="text-base text-secondary-light line-through">${product.originalPrice}</span>
                        <span className="rounded-full bg-accent-green/10 text-accent-green px-2 py-0.5 text-xs font-semibold">
                          Save ${(product.originalPrice ?? 0) - product.price}
                        </span>
                      </div>
                      <a
                        href={product.affiliateUrl}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-accent-blue px-4 py-3 text-sm font-semibold text-white hover:bg-accent-blue-hover transition-colors shadow-[0_4px_12px_var(--btn-shadow)]"
                      >
                        View Deal <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div>
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-accent-blue" />
            <h2 className="font-heading text-2xl font-bold text-primary-dark">All Watches</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {allProducts.map((product) => (
              <div key={product.id} className="rounded-xl border border-card-border p-4 hover:shadow-md transition-shadow">
                <p className="text-xs text-secondary-light">{product.brand}</p>
                <Link href={`/shop/${product.id}`}>
                  <h3 className="font-heading text-sm font-semibold text-primary-dark hover:text-accent-blue transition-colors mt-1">{product.name}</h3>
                </Link>
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-heading font-bold text-primary-dark">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-secondary-light line-through">${product.originalPrice}</span>
                  )}
                </div>
                <a
                  href={product.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-accent-blue px-3 py-2 text-xs font-semibold text-white hover:bg-accent-blue-hover transition-colors"
                >
                  View Deal <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-xl bg-gray-50 border border-card-border p-6 text-center">
          <p className="text-sm text-secondary">
            <strong>Affiliate Disclosure:</strong> WristNerd earns commissions from qualifying purchases made through affiliate links on this page. Prices and availability are subject to change.
          </p>
          <Link href="/shop" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent-blue hover:text-accent-blue-hover">
            Read Full Reviews <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
