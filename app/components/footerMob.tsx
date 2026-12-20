"use client"

import { Heart, Home, UserRound, EighthNotes } from "lucide-react"
import NavigationLink from "./NavigationLink"

const FooterMob = () => {
  const navigationItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/songs", label: "Songs", icon: EighthNotes },
    { href: "/favorites", label: "Favorites", icon: Heart },
    { href: "/profile", label: "Profile", icon: UserRound },
  ]

  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-light-outline dark:border-dark-outline bg-light-surface-elevated/95 dark:bg-dark-surface-elevated/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <nav aria-label="Mobile navigation" className="mx-auto flex max-w-lg items-center justify-around px-3 py-1">
        {navigationItems.map((item) => (
          <NavigationLink key={item.href} {...item} variant="mobile" />
        ))}
      </nav>
    </footer>
  )
}

export default FooterMob