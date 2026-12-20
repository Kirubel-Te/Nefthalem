import FavoriteSongCard from "../../components/FavoriteSongCard"

const favoriteSongs = [
    { title: "Nefthalem Anthem", genre: "Traditional", category: "Hymn" },
    { title: "Amazing Grace", genre: "Gospel", category: "Worship" },
    { title: "Be Thou My Vision", genre: "Hymn", category: "Traditional" },
    { title: "How Great Thou Art", genre: "Gospel", category: "Worship" },
]

const FavoritesPage = () => {
    return (
        <main className="flex-1 text-light-on-surface dark:text-dark-on-surface">
            <h1 className="mt-8 px-4 text-3xl font-bold">Favorites</h1>
            <section className="mx-auto mt-6 w-full px-4 pb-8" aria-labelledby="favorite-songs-heading">
                <h2 id="favorite-songs-heading" className="sr-only">Favorite songs</h2>
                <p className="mt-2 px-4 text-md font-light text-light-subtle-copy dark:text-dark-subtle-copy mb-4">
                    A total of {favoriteSongs.length} song{favoriteSongs.length !== 1 ? "s" : ""} found
                </p>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {favoriteSongs.map((song) => (
                        <FavoriteSongCard key={song.title} {...song} />
                    ))}
                </div>
            </section>
        </main>
    )
}

export default FavoritesPage