"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, Check, Copy, Heart, Pin } from "lucide-react"

type SinglePageHeaderProps = {
    title: string
}

const SinglePageHeader = ({ title }: SinglePageHeaderProps) => {
    const [isLiked, setIsLiked] = useState(false)
    const [isPinned, setIsPinned] = useState(false)
    const [copyStatus, setCopyStatus] = useState("")

    const copySongLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href)
            setCopyStatus("Song link copied")
        } catch {
            setCopyStatus("Unable to copy song link")
        }
    }

    return (
        <header className="flex min-h-16 w-full items-center justify-between gap-2 border-b border-light-outline dark:border-dark-outline bg-light-surface-elevated dark:bg-dark-surface-elevated px-3 sm:px-4">
            <div className="flex min-w-0 flex-1 items-center gap-1">
                <Link
                    href="/"
                    aria-label="Back to home"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-light-on-surface dark:text-dark-on-surface transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                    <ArrowLeft size={22} aria-hidden="true" />
                </Link>
                <h1 className="truncate text-base font-semibold text-light-on-surface-elevated dark:text-dark-on-surface-elevated sm:text-lg">{title}</h1>
            </div>

            <div className="flex shrink-0 items-center">
                <button
                    type="button"
                    onClick={() => setIsLiked((liked) => !liked)}
                    aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
                    aria-pressed={isLiked}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-11 sm:w-11"
                >
                    <Heart
                        size={20}
                        fill={isLiked ? "var(--color-gold)" : "none"}
                        stroke={isLiked ? "var(--color-gold)" : "currentColor"}
                        aria-hidden="true"
                    />
                </button>
                <button
                    type="button"
                    onClick={() => setIsPinned((pinned) => !pinned)}
                    aria-label={isPinned ? `Unpin ${title}` : `Pin ${title}`}
                    aria-pressed={isPinned}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-11 sm:w-11"
                >
                    <Pin
                        size={20}
                        fill={isPinned ? "var(--color-gold)" : "none"}
                        stroke={isPinned ? "var(--color-gold)" : "currentColor"}
                        aria-hidden="true"
                    />
                </button>
                <button
                    type="button"
                    onClick={copySongLink}
                    aria-label="Copy song link"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-11 sm:w-11"
                >
                    {copyStatus === "Song link copied"
                        ? <Check size={20} aria-hidden="true" />
                        : <Copy size={20} aria-hidden="true" />}
                </button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">{copyStatus}</span>
        </header>
    )
}

export default SinglePageHeader
