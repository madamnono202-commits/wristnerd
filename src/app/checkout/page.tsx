"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { products } from "@/data/products";

export default function CheckoutPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-primary-dark text-white py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <h1 className="font-heading text-3xl font-bold">How It Works</h1>
          <p className="mt-2 text-white/60">WristNerd is your trusted smartwatch advisor. We don&apos;t sell watches directly &mdash; we help you find the best deals.</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {[
            { step: "1", title: "Browse Reviews", description: "Explore our AI-powered reviews and detailed comparisons to find the smartwatch that fits your lifestyle." },
            { step: "2", title: "Compare Options", description: "Use our side-by-side comparison tool to evaluate specs, features, and prices across different models." },
            { step: "3", title: "Get the Best Deal", description: "Click 'View Deal' to be redirected to a trusted retailer where you can purchase at the best available price." },
          ].map((item) => (
            <div key={item.step} className="flex gap-6 items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-blue text-white font-heading text-xl font-bold shrink-0">
                {item.step}
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-primary-dark">{item.title}</h2>
                <p className="mt-1 text-secondary leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-white p-8 shadow-sm border border-card-border">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-accent-blue" />
            <h3 className="font-heading text-lg font-semibold text-primary-dark">Featured Picks</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.slice(0, 4).map((product) => (
              <a
                key={product.id}
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-3 rounded-lg border border-card-border p-3 hover:border-accent-blue transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-dark flex items-center justify-center shrink-0">
                  <span className="text-white font-heading font-bold text-sm">{product.name.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-primary-dark">{product.name}</p>
                  <p className="text-xs text-accent-blue font-bold">${product.price}</p>
                </div>
                <ExternalLink className="h-4 w-4 text-secondary-light shrink-0" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-amber-50 border border-amber-200 p-6">
          <p className="text-sm text-amber-800">
            <strong>Affiliate Disclosure:</strong> WristNerd is an independent review site. We may earn affiliate commissions when you purchase through our links, at no extra cost to you. This supports our ability to provide free, unbiased reviews and comparisons.
          </p>
        </div>
      </div>
    </div>
  );
}
