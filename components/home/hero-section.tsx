import Image from "next/image"
import { MessageCircle } from "lucide-react"
import { Section, WhatsAppCTA, ButtonLink } from "@/components/shared"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center lg:px-8 lg:py-32">
        <h1 className="font-serif text-5xl text-foreground md:text-7xl lg:text-8xl">
          O Meu Momento
        </h1>
        <p className="mt-4 text-lg font-semibold text-foreground md:text-xl">
          Mais do que um presente. E um momento.
        </p>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
          Presentes personalizados que se transformam em memorias
          inesqueciveis. Cada detalhe pensado com carinho para celebrar quem
          voce ama.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppCTA message="Ola! Gostaria de fazer um pedido no O Meu Momento.">
            <MessageCircle className="h-4 w-4" />
            Pedir pelo WhatsApp
          </WhatsAppCTA>
          <ButtonLink href="/shop" variant="outline">
            Ver Catalogo
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
