"use client"

import { useState } from "react"
import { MessageCircle, Send } from "lucide-react"
import { Section, SectionTitle, SectionSubtitle } from "@/components/shared"
import { whatsappLink } from "@/lib/data"

const ORDER_TYPES = [
  "Aniversario",
  "Casamento",
  "Lembrancinhas",
  "Caneca",
  "Kit Presente",
  "Outro",
]

interface FormData {
  name: string
  whatsapp: string
  orderType: string
  quantity: string
  eventDate: string
  themeColors: string
  customPhrase: string
}

const initialForm: FormData = {
  name: "",
  whatsapp: "",
  orderType: "",
  quantity: "",
  eventDate: "",
  themeColors: "",
  customPhrase: "",
}

export function CustomOrderForm() {
  const [form, setForm] = useState<FormData>(initialForm)

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const message = [
      `Ola! Gostaria de fazer uma encomenda personalizada:`,
      ``,
      `Nome: ${form.name}`,
      `WhatsApp: ${form.whatsapp}`,
      `Tipo: ${form.orderType}`,
      `Quantidade: ${form.quantity}`,
      `Data do evento: ${form.eventDate}`,
      `Tema/Cores: ${form.themeColors}`,
      `Frase personalizada: ${form.customPhrase}`,
    ].join("\n")

    window.open(whatsappLink(message), "_blank")
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"

  return (
    <Section>
      <div className="mx-auto max-w-2xl">
        <SectionTitle>Monte sua encomenda</SectionTitle>
        <SectionSubtitle>
          Preencha os detalhes abaixo e enviaremos tudo pelo WhatsApp para
          confirmar seu pedido.
        </SectionSubtitle>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-medium text-foreground">
                Nome
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Seu nome completo"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="whatsapp" className="text-sm font-medium text-foreground">
                WhatsApp
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                required
                placeholder="(11) 99999-9999"
                value={form.whatsapp}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="orderType" className="text-sm font-medium text-foreground">
                Tipo de pedido
              </label>
              <select
                id="orderType"
                name="orderType"
                required
                value={form.orderType}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione...</option>
                {ORDER_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quantity" className="text-sm font-medium text-foreground">
                Quantidade
              </label>
              <input
                id="quantity"
                name="quantity"
                type="text"
                required
                placeholder="Ex: 10 unidades"
                value={form.quantity}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="eventDate" className="text-sm font-medium text-foreground">
                Data do evento
              </label>
              <input
                id="eventDate"
                name="eventDate"
                type="date"
                required
                value={form.eventDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="themeColors" className="text-sm font-medium text-foreground">
                Tema / Cores
              </label>
              <input
                id="themeColors"
                name="themeColors"
                type="text"
                placeholder="Ex: Rosa e dourado, floral"
                value={form.themeColors}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="customPhrase" className="text-sm font-medium text-foreground">
              Frase personalizada
            </label>
            <textarea
              id="customPhrase"
              name="customPhrase"
              rows={3}
              placeholder="Ex: Obrigado por fazer parte deste momento especial!"
              value={form.customPhrase}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Send className="h-4 w-4" />
            Enviar pelo WhatsApp
          </button>
        </form>
      </div>
    </Section>
  )
}
