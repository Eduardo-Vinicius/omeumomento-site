"use client"

import { useState } from "react"
import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle, WhatsAppCTA } from "@/components/shared"
import { PRODUCTS, PRODUCT_CATEGORIES, whatsappLink } from "@/lib/data"
import { cn } from "@/lib/utils"

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filtered =
    activeCategory === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory)

  return (
    <Section>
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PRODUCT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs font-medium text-muted-foreground">
                {product.category}
              </span>
              <h3 className="mt-1 text-base font-semibold text-card-foreground">
                {product.name}
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-primary">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </span>
                <a
                  href={whatsappLink(
                    `Ola! Gostaria de encomendar: ${product.name} (R$ ${product.price.toFixed(2).replace(".", ",")})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Pedir
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
