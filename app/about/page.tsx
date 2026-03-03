import { Heart, Gift, Lightbulb, Sparkles } from "lucide-react"
import {
  Section,
  SectionTitle,
  SectionSubtitle,
  WhatsAppCTA,
} from "@/components/shared"
import { MessageCircle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sobre | O Meu Momento",
  description:
    "Conheca a historia por tras do O Meu Momento. Criamos presentes personalizados que se transformam em memorias inesqueciveis.",
}

const values = [
  {
    icon: Heart,
    title: "Quem somos",
    description:
      "Somos um atelie de presentes personalizados nascido do desejo de tornar cada celebracao mais significativa. Acreditamos que os melhores presentes sao aqueles que carregam uma historia, um nome, uma data — algo que faz o coracao bater mais forte.",
  },
  {
    icon: Gift,
    title: "O que fazemos",
    description:
      "Criamos canecas personalizadas, lembrancinhas para festas e eventos, kits presente e projetos sob encomenda. Cada peca e pensada e produzida com carinho, atencao aos detalhes e materiais de qualidade para garantir que o resultado emocione.",
  },
  {
    icon: Lightbulb,
    title: "Por que fazemos",
    description:
      "Porque acreditamos que momentos importam. Um presente personalizado nao e apenas um objeto — e uma forma de dizer 'eu pensei em voce'. E essa intencao que transforma algo simples em algo inesquecivel.",
  },
  {
    icon: Sparkles,
    title: "A importancia dos momentos",
    description:
      "A vida e feita de momentos. Aniversarios, casamentos, formaturas, chas de bebe, datas especiais... cada um deles merece ser celebrado de forma unica. Nos existimos para ajudar voce a tornar esses momentos ainda mais memoraveis.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl">
            Sobre nos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Conheca a historia, os valores e a paixao que movem o O Meu
            Momento. Mais do que uma marca, somos um convite para celebrar a
            vida com mais significado.
          </p>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/40">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-card-foreground">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Quote */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <blockquote className="font-serif text-3xl text-foreground md:text-4xl lg:text-5xl">
            {'"Nao e sobre coisas. E sobre memorias."'}
          </blockquote>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            — O Meu Momento
          </p>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="flex flex-col items-center text-center">
          <SectionTitle>Pronto para criar o seu momento?</SectionTitle>
          <SectionSubtitle>
            Entre em contato e vamos transformar sua ideia em algo especial.
          </SectionSubtitle>
          <WhatsAppCTA
            message="Ola! Conheci o O Meu Momento e gostaria de saber mais."
            className="mt-8"
          >
            <MessageCircle className="h-4 w-4" />
            Falar com a gente
          </WhatsAppCTA>
        </div>
      </Section>
    </>
  )
}
