export const WHATSAPP_NUMBER = "5511954856733"
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export function whatsappLink(message: string) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Sobre", href: "/about" },
  { label: "Depoimentos", href: "/testimonials" },
  { label: "Loja", href: "/shop" },
  { label: "Sob Encomenda", href: "/custom-orders" },
  { label: "Contato", href: "/contact" },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Juliana Costa",
    occasion: "Aniversario",
    message:
      "Encomendei um kit personalizado para o aniversario da minha filha e foi simplesmente perfeito! Cada detalhe foi pensado com carinho. Todos os convidados amaram.",
  },
  {
    id: 2,
    name: "Rafael Mendes",
    occasion: "Casamento",
    message:
      "As lembrancinhas do nosso casamento ficaram lindas. O Meu Momento entendeu exatamente o que queriamos e entregou algo muito acima das nossas expectativas.",
  },
  {
    id: 3,
    name: "Camila Oliveira",
    occasion: "Cha de Bebe",
    message:
      "Fiz as lembrancinhas do meu cha de bebe aqui e amei! Tudo personalizado, delicado e com muito capricho. Recomendo de olhos fechados.",
  },
  {
    id: 4,
    name: "Fernanda Lima",
    occasion: "Dia das Maes",
    message:
      "Presenteei minha mae com uma caneca personalizada e ela chorou de emocao. E muito mais do que um presente, e um momento inesquecivel.",
  },
  {
    id: 5,
    name: "Lucas Pereira",
    occasion: "Formatura",
    message:
      "O kit de formatura que encomendei ficou impecavel. Qualidade excelente e atendimento nota 10. Muito obrigado por tornarem esse momento ainda mais especial!",
  },
  {
    id: 6,
    name: "Ana Beatriz Santos",
    occasion: "Aniversario de Namoro",
    message:
      "Queria algo unico pro nosso aniversario e encontrei aqui. O presente personalizado emocionou a gente. Sem palavras para agradecer!",
  },
]

export interface Product {
  id: number
  name: string
  price: number
  category: string
  description: string
  image: string
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Caneca Personalizada com Nome",
    price: 45,
    category: "Canecas",
    description:
      "Caneca de ceramica personalizada com o nome e frase de sua escolha. Perfeita para presentear alguem especial.",
    image: "/images/product-mug.jpg",
  },
  {
    id: 2,
    name: "Kit Lembrancinha Aniversario",
    price: 89,
    category: "Lembrancinhas",
    description:
      "Kit com 10 lembrancinhas personalizadas para festa de aniversario. Inclui tag com nome e data.",
    image: "/images/product-party.jpg",
  },
  {
    id: 3,
    name: "Caixa Presente Especial",
    price: 150,
    category: "Kits Presente",
    description:
      "Caixa personalizada com itens surpresa: caneca, chaveiro e cartao feito a mao. Ideal para ocasioes especiais.",
    image: "/images/product-giftbox.jpg",
  },
  {
    id: 4,
    name: "Lembrancinha Casamento Elegante",
    price: 120,
    category: "Lembrancinhas",
    description:
      "Conjunto de 15 lembrancinhas sofisticadas para casamento. Personalizacao completa com nomes e data.",
    image: "/images/product-wedding.jpg",
  },
  {
    id: 5,
    name: "Caneca Casal Personalizada",
    price: 75,
    category: "Canecas",
    description:
      "Par de canecas personalizado para casais. Com nomes, data e ilustracao exclusiva.",
    image: "/images/product-couple-mug.jpg",
  },
  {
    id: 6,
    name: "Kit Cha de Bebe",
    price: 180,
    category: "Kits Presente",
    description:
      "Kit completo para cha de bebe: 20 lembrancinhas tematicas personalizadas com nome do bebe e data do evento.",
    image: "/images/product-baby.jpg",
  },
  {
    id: 7,
    name: "Porta-Retrato Personalizado",
    price: 55,
    category: "Personalizados",
    description:
      "Porta-retrato em MDF com gravacao personalizada. Inclui frase e nome de sua escolha.",
    image: "/images/product-frame.jpg",
  },
  {
    id: 8,
    name: "Kit Padrinhos Premium",
    price: 220,
    category: "Kits Presente",
    description:
      "Kit exclusivo para padrinhos: caixa personalizada com caneca, sabonete artesanal e cartao especial.",
    image: "/images/product-groomsmen.jpg",
  },
]

export const PRODUCT_CATEGORIES = [
  "Todos",
  "Canecas",
  "Lembrancinhas",
  "Kits Presente",
  "Personalizados",
]

export const PRICING_PLANS = [
  {
    name: "O Meu Momento Start",
    price: "ate R$ 50",
    features: [
      "1 item personalizado simples (caneca OU lembrancinha)",
      "Prazo de entrega padrao",
      "Ideal para um presente rapido e significativo",
    ],
    message:
      "Ola! Gostaria de fazer um pedido do plano Start - O Meu Momento.",
  },
  {
    name: "O Meu Momento Essential",
    price: "R$ 51 a R$ 120",
    features: [
      "Kit com 2 a 3 itens OU pequeno conjunto de lembrancinhas",
      "Personalizacao com frase + tema/cor",
      "Perfeito para aniversarios e datas comemorativas",
    ],
    message:
      "Ola! Gostaria de fazer um pedido do plano Essential - O Meu Momento.",
  },
  {
    name: "O Meu Momento Special",
    price: "R$ 121 a R$ 250",
    highlighted: true,
    features: [
      "Kit completo (3 a 6 itens) OU lembrancinhas para evento pequeno",
      "Personalizacao avancada (tema + nome + data)",
      "Ideal para chas, batizados e eventos intimos",
    ],
    message:
      "Ola! Gostaria de fazer um pedido do plano Special - O Meu Momento.",
  },
  {
    name: "O Meu Momento Premium",
    price: "a partir de R$ 250",
    features: [
      "Projeto totalmente personalizado",
      "Eventos maiores, kits premium e personalizacao exclusiva",
      "Atendimento prioritario + apresentacao de conceito/tema",
      "Perfeito para casamentos e grandes celebracoes",
    ],
    message:
      "Ola! Gostaria de fazer um pedido do plano Premium - O Meu Momento.",
  },
]
