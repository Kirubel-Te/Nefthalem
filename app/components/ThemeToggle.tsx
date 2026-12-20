"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

const THEME_CYCLE = ["light", "dark"] as const
const subscribeToMount = () => () => {}
const getMountSnapshot = () => true
const getServerMountSnapshot = () => false

const ThemeToggle = () => {
    const { theme, resolvedTheme, setTheme } = useTheme()
    const mounted = useSyncExternalStore(subscribeToMount, getMountSnapshot, getServerMountSnapshot)
    const currentTheme = THEME_CYCLE.find((option) => option === theme) ?? "light"
    const currentIndex = THEME_CYCLE.indexOf(currentTheme)
    const nextTheme = THEME_CYCLE[(currentIndex + 1) % THEME_CYCLE.length]
    const Icon = mounted && resolvedTheme === "dark" ? Moon : Sun
    const accessibleLabel = mounted
        ? `Theme is ${currentTheme}. Switch to ${nextTheme} mode`
        : "Change color theme"

    return (
        <button
            type="button"
            aria-label={accessibleLabel}
            title={accessibleLabel}
            onClick={() => setTheme(nextTheme)}
            className="flex h-10 w-10 items-center justify-center p-0 text-light-on-surface dark:text-dark-on-surface transition-colors rounded-full cursor-pointer hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface dark:focus-visible:ring-offset-dark-surface lg:h-11 lg:w-11"
        >
            <Icon className="h-6 w-6" aria-hidden="true" />
        </button>
    )
}

export default ThemeToggle
