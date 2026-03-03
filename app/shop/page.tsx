import { Section } from "@/components/shared"
import { ProductCatalog } from "@/components/shop/product-catalog"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Loja | O Meu Momento",
  description:
    "Explore nosso catalogo de presentes personalizados, canecas, lembrancinhas e kits presente.",
}

export default function ShopPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl">
            Nossa Loja
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Explore nossos produtos personalizados. Cada item pode ser
            customizado com nomes, datas, frases e cores para tornar seu
            presente verdadeiramente unico.
          </p>
        </div>
      </Section>

      {/* Catalog */}
      <ProductCatalog />
    </>
  )
}
