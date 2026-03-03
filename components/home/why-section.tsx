import { Heart, Sparkles, Clock, Star } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle } from "@/components/shared"

const reasons = [
  {
    icon: Heart,
    title: "Feito com Carinho",
    description:
      "Cada item e preparado manualmente, com atencao aos detalhes e muito amor em cada etapa do processo.",
  },
  {
    icon: Sparkles,
    title: "Personalizacao Unica",
    description:
      "Nenhum presente e igual ao outro. Personalizamos com nomes, datas, frases e temas que fazem sentido para voce.",
  },
  {
    icon: Clock,
    title: "Momentos que Ficam",
    description:
      "Nao vendemos coisas. Criamos memorias. Um presente personalizado carrega significado e emocao que duram para sempre.",
  },
  {
    icon: Star,
    title: "Qualidade Premium",
    description:
      "Utilizamos materiais de alta qualidade para garantir que cada presente seja tao especial por fora quanto e por dentro.",
  },
]

export function WhySection() {
  return (
    <Section>
      <SectionTitle>Por que faz diferenca?</SectionTitle>
      <SectionSubtitle>
        Porque celebrar as pessoas que amamos merece mais do que algo generico.
        Merece algo pensado, sentido e unico.
      </SectionSubtitle>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="flex flex-col items-start rounded-xl border border-border bg-card p-6"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/40">
              <reason.icon className="h-5 w-5 text-primary" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-card-foreground">
              {reason.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
