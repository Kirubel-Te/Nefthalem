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
        <main className="flex-1 text-light-on-surface dark:text-dark-on-surface">
            <div className="mx-auto mt-8 flex w-full items-center justify-between gap-3 px-4">
                <h1 className="text-3xl font-bold">
                    Explore Songs You&apos;ve Written so Far!
                </h1>
                
                <div className="hidden shrink-0 items-center gap-2 lg:flex">
                    <label htmlFor="song-sort-desktop" className="text-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Sort by
                    </label>
                    <select
                        id="song-sort-desktop"
                        value={sortOrder}
                        onChange={(event) => setSortOrder(event.target.value === "title" ? "title" : "recent")}
                        className="min-h-11 max-w-47.5 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container px-4 text-sm font-medium text-light-on-surface-container dark:text-dark-on-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                        <option value="recent">Recently added</option>
                        <option value="title">Title A–Z</option>
                    </select>
                </div>
                <Link
                    href="/add-song"
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-light-primary dark:bg-dark-primary px-3 text-sm font-semibold text-light-on-primary dark:text-dark-on-primary transition-colors hover:bg-light-primary-hover dark:hover:bg-dark-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-4 lg:hidden"
                >
                    <Plus size={18} aria-hidden="true" />
                    <span className="sm:hidden">Add</span>
                    <span className="hidden sm:inline">Add Song</span>
                </Link>
            </div>
            <p className="mt-4 px-4 text-md font-light text-light-subtle-copy dark:text-dark-subtle-copy">
                    “Naphtali is a hind let loose: he giveth goodly words.”
                    — Genesis 49:21 (KJV)
                </p>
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
                            className={`inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                                isSelected
                                    ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                                    : "border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-container dark:text-dark-on-surface-container hover:bg-light-chip dark:hover:bg-dark-chip"
                            }`}
                        >
                            {category}
                        </button>
                    )
                })}
            </div>
            <div className="mx-auto mt-4 flex w-full items-center justify-end gap-2 px-4 lg:hidden">
                <label htmlFor="song-sort" className="text-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Sort by
                </label>
                <select
                    id="song-sort"
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value === "title" ? "title" : "recent")}
                    className="min-h-11 max-w-47.5 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container px-4 text-sm font-medium text-light-on-surface-container dark:text-dark-on-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                    <option value="recent">Recently added</option>
                    <option value="title">Title A–Z</option>
                </select>
            </div>
            <p className="mt-4 px-4 text-base font-light text-light-on-surface-variant dark:text-dark-on-surface-variant">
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
                    <p className="rounded-2xl border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 text-center text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        No songs found in this category yet.
                    </p>
                )}
            </section>
        </main>
    )
}

export default Songs