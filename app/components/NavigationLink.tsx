"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { LucideIcon } from "lucide-react"

type NavigationLinkProps = {
  href: string
  label: string
  icon: LucideIcon
  variant: "desktop" | "mobile"
}

const NavigationLink = ({ href, label, icon: Icon, variant }: NavigationLinkProps) => {
  const pathname = usePathname()
  const isActive = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  if (variant === "mobile") {
    return (
      <Link
        href={href}
        aria-label={label}
        aria-current={isActive ? "page" : undefined}
        title={label}
        className={`relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-light-on-surface dark:text-dark-on-surface before:absolute before:inset-x-4 before:top-0 before:h-1 before:rounded-full before:content-[''] ${
          isActive ? "before:bg-gold" : "before:bg-transparent"
        }`}
      >
        <Icon size={20} aria-hidden="true" />
        <span className="text-[10px] leading-3">{label}</span>
      </Link>
    )
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`relative flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-light-on-surface dark:text-dark-on-surface transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-1 after:rounded-full after:content-[''] hover:bg-light-chip dark:hover:bg-dark-chip hover:after:bg-gold ${
        isActive ? "after:bg-gold" : "after:bg-transparent"
      }`}
    >
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
    </Link>
  )
}

export default NavigationLink
