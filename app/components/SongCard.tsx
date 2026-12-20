"use client"

import { useState } from "react"
import { Heart, Pin } from "lucide-react"

type SongCardProps = {
  title: string
  genre: string
  category: string
  musicalKey: string
}

const SongCard = ({ title, genre, category, musicalKey }: SongCardProps) => {
  const [isLiked, setIsLiked] = useState(false)
  const [isPinned, setIsPinned] = useState(false)

  return (
    <article className="flex min-h-40 items-center gap-4 rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-5 shadow-card hover:shadow-card-hover transition-shadow duration-150">
      <div className="flex min-h-28 min-w-0 flex-1 flex-col justify-between">
        <h2 className="truncate text-lg font-semibold text-light-on-surface-container dark:text-dark-on-surface-container">{title}</h2>
        <p className="text-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">{genre}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-light-chip dark:bg-dark-chip px-3 py-1 text-xs font-semibold text-light-on-chip dark:text-dark-on-chip">
            {category}
          </span>
          <span className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Key: {musicalKey}</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center">
        <button
          type="button"
          onClick={() => setIsLiked((liked) => !liked)}
          aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
          aria-pressed={isLiked}
          className="flex h-11 w-11 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <Heart
            size={22}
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
          className="flex h-11 w-11 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <Pin
            size={21}
            fill={isPinned ? "var(--color-gold)" : "none"}
            stroke={isPinned ? "var(--color-gold)" : "currentColor"}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  )
}

export default SongCard
