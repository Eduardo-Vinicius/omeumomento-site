import { Check, MessageCircle } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle, WhatsAppCTA } from "@/components/shared"
import { PRICING_PLANS } from "@/lib/data"
import { cn } from "@/lib/utils"

export function PricingSection() {
  return (
    <Section className="bg-secondary">
      <SectionTitle>Nossos Planos</SectionTitle>
      <SectionSubtitle>
        Escolha o plano ideal para o seu momento especial. Todos incluem
        personalizacao e atendimento dedicado.
      </SectionSubtitle>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "flex flex-col rounded-2xl border bg-card p-6 transition-shadow hover:shadow-md",
              plan.highlighted
                ? "border-primary shadow-md"
                : "border-border"
            )}
          >
            {plan.highlighted && (
              <span className="mb-3 inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Mais Popular
              </span>
            )}
            <h3 className="text-lg font-bold text-card-foreground">{plan.name}</h3>
            <p className="mt-1 text-sm font-semibold text-primary">
              {plan.price}
            </p>
            <ul className="mt-5 flex flex-1 flex-col gap-2.5">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <WhatsAppCTA
              message={plan.message}
              className={cn(
                "mt-6 w-full",
                !plan.highlighted &&
                  "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
              )}
            >
              <MessageCircle className="h-4 w-4" />
              Escolher este plano
            </WhatsAppCTA>
          </div>
        ))}
      </div>
    </Section>
  )
}
