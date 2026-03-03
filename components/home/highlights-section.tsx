import { Gift, PartyPopper, Palette } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle, ButtonLink } from "@/components/shared"

const highlights = [
  {
    icon: Gift,
    title: "Presentes Personalizados",
    description:
      "Canecas, porta-retratos e itens unicos com o toque pessoal que faz toda a diferenca. Cada peca e feita sob medida para emocionar.",
    href: "/shop",
  },
  {
    icon: PartyPopper,
    title: "Lembrancinhas",
    description:
      "Lembrancinhas encantadoras para aniversarios, casamentos, chas e batizados. Personalizacao completa com nome, data e tema.",
    href: "/shop",
  },
  {
    icon: Palette,
    title: "Sob Encomenda",
    description:
      "Projetos exclusivos criados especialmente para voce. Conte sua ideia e nos transformamos em realidade com todo o carinho.",
    href: "/custom-orders",
  },
]

export function HighlightsSection() {
  return (
    <Section className="bg-secondary">
      <SectionTitle>O que criamos para voce</SectionTitle>
      <SectionSubtitle>
        Cada produto e pensado para transformar momentos simples em memorias que
        duram para sempre.
      </SectionSubtitle>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center transition-shadow hover:shadow-md"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/40">
              <item.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-card-foreground">
              {item.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
            <ButtonLink
              href={item.href}
              variant="secondary"
              className="mt-5"
            >
              Conhecer
            </ButtonLink>
          </div>
        ))}
      </div>
    </Section>
  )
}
