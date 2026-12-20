"use client"

import { useState } from "react"
import { Heart, Pin } from "lucide-react"

type FavoriteSongCardProps = {
  title: string
  genre: string
  category: string
}

const FavoriteSongCard = ({ title, genre, category }: FavoriteSongCardProps) => {
  const [isLiked, setIsLiked] = useState(true)
  const [isPinned, setIsPinned] = useState(false)

  return (
    <article className="flex min-h-44 flex-col rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-4 shadow-card transition-shadow duration-150 hover:shadow-card-hover">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-light-chip dark:bg-dark-chip px-3 py-1 text-xs font-semibold text-light-on-chip dark:text-dark-on-chip">
          {category}
        </span>
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsLiked((liked) => !liked)}
            aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
            aria-pressed={isLiked}
            className="flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Heart
              size={21}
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
            className="flex h-10 w-10 items-center justify-center rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors hover:bg-light-chip dark:hover:bg-dark-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Pin
              size={20}
              fill={isPinned ? "var(--color-gold)" : "none"}
              stroke={isPinned ? "var(--color-gold)" : "currentColor"}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-7 py-3">
        <h3 className="line-clamp-2 text-lg font-semibold text-light-on-surface-container dark:text-dark-on-surface-container">{title}</h3>
        <p className="text-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">{genre}</p>
      </div>
    </article>
  )
}

export default FavoriteSongCard
