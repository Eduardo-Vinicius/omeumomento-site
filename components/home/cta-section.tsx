import { MessageCircle } from "lucide-react"
import { Section, WhatsAppCTA, ButtonLink } from "@/components/shared"

export function CTASection() {
  return (
    <Section>
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-12 text-center lg:px-16 lg:py-16">
        <p className="font-serif text-3xl text-foreground md:text-4xl">
          Vamos criar o seu momento?
        </p>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
          Cada presente conta uma historia. Conte a sua para nos e vamos
          transformar em algo inesquecivel.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppCTA message="Ola! Gostaria de criar um momento especial com O Meu Momento.">
            <MessageCircle className="h-4 w-4" />
            Falar no WhatsApp
          </WhatsAppCTA>
          <ButtonLink href="/custom-orders" variant="outline">
            Fazer Encomenda
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
