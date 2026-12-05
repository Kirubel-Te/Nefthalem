'use client'

import Image from "next/image"
import Link from "next/link"
import {usePathname} from "next/navigation"
import {Heart, Home, Moon, Search, UserRound, EighthNotes} from "lucide-react"

// insert src the favicon image
const Header = () => {
    const pathname = usePathname()
    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
    const navLinkClass = (href: string) =>
        `relative flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-[#1B3764] transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-1 after:rounded-full after:content-[''] hover:bg-[#EDF0FF] hover:after:bg-[#FFCA42] ${
            isActive(href) ? "after:bg-[#FFCA42]" : "after:bg-transparent"
        }`

    return(
        <header className="flex min-h-16 items-center justify-between gap-2 border-b border-[#1B3764] px-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0 lg:px-4">
            <Link href="/" aria-label="Nefthalem Choir home" className="flex min-w-0 items-center gap-2">
                <Image
                    src="/nefthalem-logo.svg"
                    alt=""
                    width={37}
                    height={37}
                    className="shrink-0"
                />
                <h1 className="truncate text-base font-bold text-[#1B3764] lg:text-[20px]">Nefthalem Choir</h1>
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
                <Link href="/" className={navLinkClass("/")} aria-current={isActive("/") ? "page" : undefined}>
                    <Home size={18} aria-hidden="true" />
                    <span>Home</span>
                </Link>
                <Link href="/songs" className={navLinkClass("/songs")} aria-current={isActive("/songs") ? "page" : undefined}>
                    <EighthNotes size={18} aria-hidden="true" />
                    <span>Songs</span>
                </Link>
                <Link href="/favorites" className={navLinkClass("/favorites")} aria-current={isActive("/favorites") ? "page" : undefined}>
                    <Heart size={18} aria-hidden="true" />
                    <span>Favorites</span>
                </Link>
                <Link href="/profile" className={navLinkClass("/profile")} aria-current={isActive("/profile") ? "page" : undefined}>
                    <UserRound size={18} aria-hidden="true" />
                    <span>Profile</span>
                </Link>
            </nav>

            <div className="flex shrink-0 items-center gap-1 lg:justify-self-end lg:gap-2">
                <button type="button" aria-label="Toggle dark mode" className="flex h-10 w-10 items-center justify-center p-0 lg:h-11 lg:w-11">
                    <Moon className = "w-6 h-6 text-[#1B3764]" />
                </button>
                <button type="button" aria-label="Search" className="flex h-10 w-10 items-center justify-center p-0 lg:h-11 lg:w-11">
                    <Search className="w-6 h-6 text-[#1B3764]" />
                </button>
                <button type="button" className="hidden min-h-11 items-center gap-2 rounded-full bg-[#1B3764] px-4 text-sm font-semibold text-[#EDF0FF] lg:flex">
                    <span aria-hidden="true">+</span>
                    <span>Add Song</span>
                </button>
            </div>
            
        </header>
    )
}

export default Header