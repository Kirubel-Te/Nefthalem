"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Home, UserRound , EighthNotes} from "lucide-react"

const FooterMob = () => {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
  const linkClass = (href: string) =>
    `relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[#1B3764] before:absolute before:inset-x-4 before:top-0 before:h-1 before:rounded-full before:content-[''] ${
      isActive(href) ? "before:bg-[#FFCA42]" : "before:bg-transparent"
    }`

  return (
    <footer className="fixed inset-x-0 bottom-0 z-50 border-t border-[#DCE3F0] bg-[#F6F8FC]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <nav aria-label="Mobile navigation" className="mx-auto flex max-w-lg items-center justify-around px-3 py-1">
        <Link href="/" className={linkClass("/")} aria-label="Home" aria-current={isActive("/") ? "page" : undefined} title="Home">
          <Home size={20} aria-hidden="true" />
          <span className="text-[10px] leading-3">Home</span>
        </Link>
        <Link href="/songs" className={linkClass("/songs")} aria-label="Songs" aria-current={isActive("/songs") ? "page" : undefined} title="Songs">
          <EighthNotes size={20} aria-hidden="true" />
          <span className="text-[10px] leading-3">Songs</span>
        </Link>
        <Link href="/favorites" className={linkClass("/favorites")} aria-label="Favorites" aria-current={isActive("/favorites") ? "page" : undefined} title="Favorites">
          <Heart size={20} aria-hidden="true" />
          <span className="text-[10px] leading-3">Favorites</span>
        </Link>
        <Link href="/profile" className={linkClass("/profile")} aria-label="Profile" aria-current={isActive("/profile") ? "page" : undefined} title="Profile">
          <UserRound size={20} aria-hidden="true" />
          <span className="text-[10px] leading-3">Profile</span>
        </Link>
      </nav>
    </footer>
  )
}

export default FooterMob