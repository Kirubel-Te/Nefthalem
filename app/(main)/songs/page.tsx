"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import Link from "next/link"
import SearchBar from "../../components/SearchBar"
import SongCard from "../../components/SongCard"

const CATEGORIES = ["All", "Hymn", "Gospel", "Worship", "Traditional"]

type Song = {
    title: string
    genre: string
    category: string
    musicalKey: string
    addedOrder: number
}

const INITIAL_SONGS: Song[] = [
    { title: "Nefthalem Anthem", genre: "Traditional", category: "Hymn", musicalKey: "D Major", addedOrder: 3 },
    { title: "Amazing Grace", genre: "Gospel", category: "Worship", musicalKey: "G Major", addedOrder: 2 },
    { title: "Be Thou My Vision", genre: "Hymn", category: "Traditional", musicalKey: "E-flat Major", addedOrder: 1 },
]

const Songs = () => {
    const [activeCategory, setActiveCategory] = useState("All")
    const [sortOrder, setSortOrder] = useState<"recent" | "title">("recent")
    const songs = INITIAL_SONGS
    const filteredSongs = songs
        .filter((song) => activeCategory === "All" || song.category === activeCategory || song.genre === activeCategory)
        .sort((first, second) =>
            sortOrder === "title"
                ? first.title.localeCompare(second.title)
                : second.addedOrder - first.addedOrder
        )

    return (
        <main className="flex-1 text-[#1B3764]">
            <div className="mx-auto mt-8 flex w-full items-center justify-between gap-3 px-4">
                <h1 className="min-w-0 flex-1 text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                    Explore Songs You&apos;ve Written so Far!
                </h1>
                <div className="hidden shrink-0 items-center gap-2 lg:flex">
                    <label htmlFor="song-sort-desktop" className="text-sm font-medium text-[#4C5F7C]">
                        Sort by
                    </label>
                    <select
                        id="song-sort-desktop"
                        value={sortOrder}
                        onChange={(event) => setSortOrder(event.target.value === "title" ? "title" : "recent")}
                        className="min-h-11 max-w-[190px] rounded-full border border-[#DCE3F0] bg-white px-4 text-sm font-medium text-[#1B3764] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42]"
                    >
                        <option value="recent">Recently added</option>
                        <option value="title">Title A–Z</option>
                    </select>
                </div>
                <Link
                    href="/add-song"
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#1B3764] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#294878] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42] sm:px-4 lg:hidden"
                >
                    <Plus size={18} aria-hidden="true" />
                    <span className="sm:hidden">Add</span>
                    <span className="hidden sm:inline">Add Song</span>
                </Link>
            </div>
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
            <div className="mx-auto mt-4 flex w-full items-center justify-end gap-2 px-4 lg:hidden">
                <label htmlFor="song-sort" className="text-sm font-medium text-[#4C5F7C]">
                    Sort by
                </label>
                <select
                    id="song-sort"
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value === "title" ? "title" : "recent")}
                    className="min-h-11 max-w-[190px] rounded-full border border-[#DCE3F0] bg-white px-4 text-sm font-medium text-[#1B3764] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42]"
                >
                    <option value="recent">Recently added</option>
                    <option value="title">Title A–Z</option>
                </select>
            </div>
            <p className="mt-4 px-4 text-base font-light text-[#4C5F7C]">
                {filteredSongs.length} song{filteredSongs.length !== 1 ? "s" : ""} found
            </p>
            <section className="mx-auto mt-5 w-full px-4 pb-8" aria-label={`${activeCategory} songs`}>
                {filteredSongs.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredSongs.map((song) => (
                            <SongCard
                                key={`${song.title}-${song.addedOrder}`}
                                title={song.title}
                                genre={song.genre}
                                category={song.category}
                                musicalKey={song.musicalKey}
                            />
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