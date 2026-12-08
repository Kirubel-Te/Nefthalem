"use client"

import { useState } from "react"
import SearchBar from "../components/SearchBar"
import SongCard from "../components/SongCard"

const CATEGORIES = ["All", "Hymn", "Gospel", "Worship", "Traditional"]

const SONGS = [
    { title: "Nefthalem Anthem", genre: "Traditional", category: "Hymn", musicalKey: "D Major" },
    { title: "Amazing Grace", genre: "Gospel", category: "Worship", musicalKey: "G Major" },
    { title: "Be Thou My Vision", genre: "Hymn", category: "Traditional", musicalKey: "E-flat Major" },
]

const Songs = () => {
    const [activeCategory, setActiveCategory] = useState("All")
    const filteredSongs = activeCategory === "All"
        ? SONGS
        : SONGS.filter((song) => song.category === activeCategory || song.genre === activeCategory)

    return (
        <main className="flex-1 text-[#1B3764]">
            <p className="mt-8 px-4 text-3xl font-bold">Explore Songs You&apos;ve Written so Far!</p>
            <div className="mx-auto mt-4 w-full px-4">
                <SearchBar />
            </div>
            <div
                className="mx-auto mt-5 flex w-full items-center gap-2 overflow-x-auto px-4 py-1 no-scrollbar"
                role="group"
                aria-label="Song categories"
            >
                {CATEGORIES.map((category) => {
                    const isSelected = activeCategory === category
                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={isSelected}
                            className={`inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42] ${
                                isSelected
                                    ? "bg-[#1B3764] text-white"
                                    : "border border-[#DCE3F0] bg-white text-[#1B3764] hover:bg-[#EDF0FF]"
                            }`}
                        >
                            {category}
                        </button>
                    )
                })}
            </div>
            <section className="mx-auto mt-5 w-full px-4 pb-8" aria-label={`${activeCategory} songs`}>
                {filteredSongs.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredSongs.map((song) => (
                            <SongCard key={song.title} {...song} />
                        ))}
                    </div>
                ) : (
                    <p className="rounded-2xl border border-[#DCE3F0] bg-white p-6 text-center text-[#4C5F7C]">
                        No songs found in this category yet.
                    </p>
                )}
            </section>
        </main>
    )
}

export default Songs