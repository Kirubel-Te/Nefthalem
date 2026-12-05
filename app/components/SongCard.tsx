"use client"

import { useState } from "react"
import { Heart } from "lucide-react"

type SongCardProps = {
  title: string
  genre: string
  category: string
  musicalKey: string
}

const SongCard = ({ title, genre, category, musicalKey }: SongCardProps) => {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <article className="flex min-h-40 items-center gap-4 rounded-2xl border border-[#DCE3F0] bg-white p-5 shadow-[0_2px_8px_rgba(27,55,100,0.06)] hover:shadow-[0_4px_12px_rgba(27,55,100,0.08)] transition-shadow duration-150">
      <div className="flex min-h-28 min-w-0 flex-1 flex-col justify-between">
        <h2 className="truncate text-lg font-semibold text-[#1B3764]">{title}</h2>
        <p className="text-sm font-medium text-[#4C5F7C]">{genre}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#EDF0FF] px-3 py-1 text-xs font-semibold text-[#1B3764]">
            {category}
          </span>
          <span className="text-sm text-[#4C5F7C]">Key: {musicalKey}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsLiked((liked) => !liked)}
        aria-label={isLiked ? `Remove ${title} from favorites` : `Add ${title} to favorites`}
        aria-pressed={isLiked}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#4C5F7C] transition-colors hover:bg-[#EDF0FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42]"
      >
        <Heart
          size={22}
          fill={isLiked ? "#FFCA42" : "none"}
          stroke={isLiked ? "#FFCA42" : "currentColor"}
          aria-hidden="true"
        />
      </button>
    </article>
  )
}

export default SongCard
