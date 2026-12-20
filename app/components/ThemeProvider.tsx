"use client"

import type { ReactNode } from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

const ThemeProvider = ({ children }: { children: ReactNode }) => (
    <NextThemesProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        disableTransitionOnChange
    >
        {children}
    </NextThemesProvider>
)

export default ThemeProvider
