import { MessageCircle, Phone, Mail, Instagram, MapPin } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle, WhatsAppCTA } from "@/components/shared"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contato | O Meu Momento",
  description:
    "Entre em contato com o O Meu Momento. Fale conosco pelo WhatsApp, e-mail ou Instagram.",
}

const contactMethods = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: "(11) 95485-6733",
    href: "https://wa.me/5511954856733",
    description: "Atendimento rapido e personalizado",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@omeumomento.com",
    href: "mailto:contato@omeumomento.com",
    description: "Para orcamentos e duvidas gerais",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@omeumomento",
    href: "https://instagram.com/omeumomento",
    description: "Acompanhe nossos trabalhos e novidades",
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-serif text-4xl text-foreground md:text-5xl lg:text-6xl">
            Contato
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Estamos prontos para ajudar voce a criar algo especial. Escolha o
            canal que preferir e vamos conversar.
          </p>
        </div>
      </Section>

      {/* Contact Methods */}
      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {contactMethods.map((method) => (
            <a
              key={method.label}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center transition-shadow hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/40">
                <method.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-card-foreground">
                {method.label}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {method.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {method.description}
              </p>
            </a>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-secondary">
        <div className="flex flex-col items-center text-center">
          <p className="font-serif text-3xl text-foreground md:text-4xl lg:text-5xl text-balance">
            Vamos criar o seu momento.
          </p>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            Cada conversa e o inicio de algo especial. Nao importa o tamanho do
            pedido — o importante e o significado que ele carrega.
          </p>
          <WhatsAppCTA
            message="Ola! Gostaria de conversar sobre um pedido com O Meu Momento."
            className="mt-8"
          >
            <MessageCircle className="h-4 w-4" />
            Comecar conversa no WhatsApp
          </WhatsAppCTA>
        </div>
      </Section>
    </>
  )
}
