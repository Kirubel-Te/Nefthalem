"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { Plus, X } from "lucide-react"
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
    const [songs, setSongs] = useState(INITIAL_SONGS)
    const [isAddSongOpen, setIsAddSongOpen] = useState(false)
    const filteredSongs = songs
        .filter((song) => activeCategory === "All" || song.category === activeCategory || song.genre === activeCategory)
        .sort((first, second) =>
            sortOrder === "title"
                ? first.title.localeCompare(second.title)
                : second.addedOrder - first.addedOrder
        )

    const handleAddSong = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const title = String(formData.get("title") ?? "").trim()
        const genre = String(formData.get("genre") ?? "").trim()
        const category = String(formData.get("category") ?? "")
        const musicalKey = String(formData.get("musicalKey") ?? "").trim()

        if (!title || !genre || !musicalKey) return

        setSongs((currentSongs) => [
            ...currentSongs,
            {
                title,
                genre,
                category,
                musicalKey,
                addedOrder: Math.max(0, ...currentSongs.map((song) => song.addedOrder)) + 1,
            },
        ])
        setActiveCategory("All")
        setSortOrder("recent")
        setIsAddSongOpen(false)
    }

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
                <button
                    type="button"
                    onClick={() => setIsAddSongOpen(true)}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#1B3764] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#294878] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCA42] sm:px-4 lg:hidden"
                >
                    <Plus size={18} aria-hidden="true" />
                    <span className="sm:hidden">Add</span>
                    <span className="hidden sm:inline">Add Song</span>
                </button>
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
            {isAddSongOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F1A2E]/50 p-4">
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="add-song-title"
                        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
                    >
                        <div className="mb-5 flex items-center justify-between gap-4">
                            <h2 id="add-song-title" className="text-xl font-bold">Add a song</h2>
                            <button
                                type="button"
                                onClick={() => setIsAddSongOpen(false)}
                                aria-label="Close add song form"
                                className="flex h-10 w-10 items-center justify-center rounded-full text-[#4C5F7C] hover:bg-[#EDF0FF]"
                            >
                                <X size={20} aria-hidden="true" />
                            </button>
                        </div>
                        <form onSubmit={handleAddSong} className="grid gap-4">
                            <label className="grid gap-1.5 text-sm font-medium">
                                Song title
                                <input name="title" required autoFocus className="min-h-11 rounded-xl border border-[#DCE3F0] px-3 font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCA42]" />
                            </label>
                            <label className="grid gap-1.5 text-sm font-medium">
                                Genre
                                <input name="genre" required placeholder="e.g. Gospel, Rock" className="min-h-11 rounded-xl border border-[#DCE3F0] px-3 font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCA42]" />
                            </label>
                            <label className="grid gap-1.5 text-sm font-medium">
                                Category
                                <select name="category" className="min-h-11 rounded-xl border border-[#DCE3F0] bg-white px-3 font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCA42]">
                                    {CATEGORIES.filter((category) => category !== "All").map((category) => (
                                        <option key={category} value={category}>{category}</option>
                                    ))}
                                </select>
                            </label>
                            <label className="grid gap-1.5 text-sm font-medium">
                                Key
                                <input name="musicalKey" required placeholder="e.g. G Major" className="min-h-11 rounded-xl border border-[#DCE3F0] px-3 font-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCA42]" />
                            </label>
                            <button type="submit" className="mt-1 min-h-11 rounded-full bg-[#1B3764] px-4 font-semibold text-white hover:bg-[#294878]">
                                Add Song
                            </button>
                        </form>
                    </section>
                </div>
            )}
        </main>
    )
}

export default Songs