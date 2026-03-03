import { Send, Heart, Package } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle } from "@/components/shared"
import { CustomOrderForm } from "@/components/custom-orders/order-form"
import { PricingSection } from "@/components/home/pricing-section"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sob Encomenda | O Meu Momento",
  description:
    "Faca sua encomenda personalizada. Conte sua ideia e transformamos em realidade com carinho e dedicacao.",
}

const steps = [
  {
    icon: Send,
    step: "1",
    title: "Voce envia os detalhes",
    description:
      "Preencha o formulario abaixo com todas as informacoes do seu pedido: tipo, quantidade, tema, frase e data do evento.",
  },
  {
    icon: Heart,
    step: "2",
    title: "Nos confirmamos e personalizamos",
    description:
      "Nossa equipe entra em contato para confirmar os detalhes e comecar a criar seu pedido com todo o carinho e atencao.",
  },
  {
    icon: Package,
    step: "3",
    title: "Voce recebe algo que vira memoria",
    description:
      "Seu pedido e finalizado e entregue com qualidade premium. O resultado e mais do que um produto — e uma lembranca inesquecivel.",
  },
]

export default function CustomOrdersPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl">
            Sob Encomenda
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Este e o coracao do O Meu Momento. Aqui voce conta sua ideia e nos
            transformamos em algo feito especialmente para voce, com todo o
            carinho e personalizacao que voce merece.
          </p>
        </div>
      </Section>

      {/* Steps */}
      <Section>
        <SectionTitle>Como funciona</SectionTitle>
        <SectionSubtitle>
          Um processo simples para criar algo unico e especial.
        </SectionSubtitle>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                {item.step}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-card-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Order Form */}
      <div className="bg-secondary">
        <CustomOrderForm />
      </div>

      {/* Pricing Plans */}
      <PricingSection />
    </>
  )
}
