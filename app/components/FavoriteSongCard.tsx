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
    <article className="flex min-h-44 flex-col rounded-2xl border border-[#DCE3F0] bg-white p-4 shadow-[0_2px_8px_rgba(27,55,100,0.06)] transition-shadow duration-150 hover:shadow-[0_4px_12px_rgba(27,55,100,0.08)]">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#EDF0FF] px-3 py-1 text-xs font-semibold text-[#1B3764]">
          {category}
        </span>
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsLiked((liked) => !liked)}
            aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
            aria-pressed={isLiked}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#4C5F7C] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42]"
          >
            <Heart
              size={21}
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
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#4C5F7C] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42]"
          >
            <Pin
              size={20}
              fill={isPinned ? "#FFCA42" : "none"}
              stroke={isPinned ? "#FFCA42" : "currentColor"}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-10 py-3">
        <h3 className="line-clamp-2 text-lg font-semibold text-[#1B3764]">{title}</h3>
        <p className="text-sm font-medium text-[#4C5F7C]">{genre}</p>
      </div>
    </article>
  )
}

export default FavoriteSongCard
