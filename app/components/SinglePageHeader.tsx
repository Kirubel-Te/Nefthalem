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
        <header className="flex min-h-16 w-full items-center justify-between gap-2 border-b border-[#DCE3F0] bg-[#F6F8FC] px-3 sm:px-4">
            <div className="flex min-w-0 flex-1 items-center gap-1">
                <Link
                    href="/"
                    aria-label="Back to home"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#1B3764] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42]"
                >
                    <ArrowLeft size={22} aria-hidden="true" />
                </Link>
                <h1 className="truncate text-base font-semibold text-[#1B3764] sm:text-lg">{title}</h1>
            </div>

            <div className="flex shrink-0 items-center">
                <button
                    type="button"
                    onClick={() => setIsLiked((liked) => !liked)}
                    aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
                    aria-pressed={isLiked}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#4C5F7C] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42] sm:h-11 sm:w-11"
                >
                    <Heart
                        size={20}
                        fill={isLiked ? "#FFCA42" : "none"}
                        stroke={isLiked ? "#FFCA42" : "currentColor"}
                        aria-hidden="true"
                    />
                </button>
                <button
                    type="button"
                    onClick={() => setIsPinned((pinned) => !pinned)}
                    aria-label={isPinned ? `Unpin ${title}` : `Pin ${title}`}
                    aria-pressed={isPinned}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#4C5F7C] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42] sm:h-11 sm:w-11"
                >
                    <Pin
                        size={20}
                        fill={isPinned ? "#FFCA42" : "none"}
                        stroke={isPinned ? "#FFCA42" : "currentColor"}
                        aria-hidden="true"
                    />
                </button>
                <button
                    type="button"
                    onClick={copySongLink}
                    aria-label="Copy song link"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#4C5F7C] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42] sm:h-11 sm:w-11"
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
