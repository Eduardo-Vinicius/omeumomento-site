import Link from "next/link"
import { cn } from "@/lib/utils"
import { whatsappLink } from "@/lib/data"

interface SectionProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function Section({ children, className, id }: SectionProps) {
  return (
    <section id={id} className={cn("px-4 py-16 lg:px-8 lg:py-24", className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h2
      className={cn(
        "text-center text-3xl font-bold text-foreground lg:text-4xl",
        className
      )}
    >
      {children}
    </h2>
  )
}

export function SectionSubtitle({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-muted-foreground",
        className
      )}
    >
      {children}
    </p>
  )
}

interface ButtonLinkProps {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary" | "outline"
  className?: string
  external?: boolean
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all"
  const variants = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground",
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, variants[variant], className)}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  )
}

export function WhatsAppCTA({
  message,
  children,
  className,
}: {
  message: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90",
        className
      )}
    >
      {children}
    </a>
  )
}
