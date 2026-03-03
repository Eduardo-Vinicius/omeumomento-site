import { MessageCircle, Quote } from "lucide-react"
import {
  Section,
  SectionTitle,
  SectionSubtitle,
  WhatsAppCTA,
} from "@/components/shared"
import { TESTIMONIALS } from "@/lib/data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Depoimentos | O Meu Momento",
  description:
    "Veja o que nossos clientes dizem sobre os presentes personalizados do O Meu Momento.",
}

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl">
            Depoimentos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Nada nos motiva mais do que ver a felicidade de quem recebe um
            presente feito com carinho. Veja o que nossos clientes dizem.
          </p>
        </div>
      </Section>

      {/* Testimonials Grid */}
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <Quote className="h-6 w-6 text-accent" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {`"${testimonial.message}"`}
              </p>
              <div className="mt-5 border-t border-border pt-4">
                <p className="text-sm font-semibold text-card-foreground">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.occasion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Thank You */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <SectionTitle>Obrigado!</SectionTitle>
          <SectionSubtitle>
            A cada depoimento, sentimos que estamos no caminho certo. Obrigado
            por confiarem em nos para fazer parte dos seus momentos mais
            especiais. Cada mensagem nos inspira a continuar criando com amor e
            dedicacao.
          </SectionSubtitle>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="flex flex-col items-center text-center">
          <SectionTitle>Quer deixar seu depoimento?</SectionTitle>
          <SectionSubtitle>
            Ficaremos felizes em ouvir sobre a sua experiencia. Envie uma
            mensagem contando como foi o seu momento.
          </SectionSubtitle>
          <WhatsAppCTA
            message="Ola! Gostaria de deixar um depoimento sobre minha experiencia com O Meu Momento."
            className="mt-8"
          >
            <MessageCircle className="h-4 w-4" />
            Enviar depoimento
          </WhatsAppCTA>
        </div>
      </Section>
    </>
  )
}
