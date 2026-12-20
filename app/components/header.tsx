'use client'

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {Heart, Home, Search, UserRound, EighthNotes, Plus} from "lucide-react"
import NavigationLink from "./NavigationLink"
import ThemeToggle from "./ThemeToggle"

const Header = () => {
    const router = useRouter()
    const navigationItems = [
        { href: "/", label: "Home", icon: Home },
        { href: "/songs", label: "Songs", icon: EighthNotes },
        { href: "/favorites", label: "Favorites", icon: Heart },
        { href: "/profile", label: "Profile", icon: UserRound },
    ]

    const focusSearchInput = () => {
        const searchInput = document.getElementById("song-search")
        if (searchInput instanceof HTMLInputElement) {
            searchInput.focus()
            searchInput.scrollIntoView({ behavior: "smooth", block: "center" })
        } else {
            router.push("/songs#song-search")
        }
    }

    return(
        <header className="flex min-h-16 items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline px-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0 lg:px-4">
            <Link href="/" aria-label="Nefthalem Choir home" className="flex min-w-0 items-center gap-2">
                <Image
                    src="/nefthalem-logo.svg"
                    alt=""
                    width={37}
                    height={37}
                    className="shrink-0"
                />
                <h1 className="truncate text-base font-bold text-light-on-surface dark:text-dark-on-surface lg:text-[20px]">Nefthalem Choir</h1>
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
                {navigationItems.map((item) => (
                    <NavigationLink key={item.href} {...item} variant="desktop" />
                ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1 lg:justify-self-end lg:gap-2">
                <ThemeToggle />
                <button type="button" aria-label="Search" className="flex h-10 w-10 items-center justify-center p-0 lg:h-11 lg:w-11 cursor-pointer" onClick={focusSearchInput}>
                    <Search className="w-6 h-6 text-light-on-surface dark:text-dark-on-surface" />
                </button>
                <Link href="/add-song" className="hidden min-h-11 items-center gap-2 rounded-full bg-light-primary dark:bg-dark-primary px-4 text-sm font-semibold text-light-on-primary-soft dark:text-dark-on-primary-soft transition-colors hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover lg:flex cursor-pointer">
                    <span aria-hidden="true"><Plus className="w-5 h-5" /></span>
                    <span>Add Song</span>
                </Link>
            </div>
            
        </header>
    )
}

export default Header