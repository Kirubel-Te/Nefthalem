import SearchBar from "../components/SearchBar"
import ScriptureVerseCard from "../components/ScriptureVerseCard"
import SongCard from "../components/SongCard"
import FavoriteSongCard from "../components/FavoriteSongCard"
import Link from "next/link"

const recentlyAddedSongs = [
  { title: "Nefthalem Anthem", genre: "Traditional", category: "Hymn", musicalKey: "D Major" },
  { title: "Amazing Grace", genre: "Gospel", category: "Worship", musicalKey: "G Major" },
  { title: "Be Thou My Vision", genre: "Hymn", category: "Traditional", musicalKey: "E-flat Major" },
]

const favoriteSongs = [
  { title: "Nefthalem Anthem", genre: "Traditional", category: "Hymn" },
  { title: "Amazing Grace", genre: "Gospel", category: "Worship" },
]

const Home = () => {
  return (
    <main className="flex-1 text-[#1B3764]">
      <p className="mt-8 px-4 text-3xl font-bold">Welcome back, Kirubel</p>
      <p className="mt-4 px-4 text-md font-light text-gray-600">
        “Naphtali is a hind let loose: he giveth goodly words.”
        — Genesis 49:21 (KJV)
      </p>
      <div className="mx-auto mt-4 w-full px-4">
        <SearchBar />
        <ScriptureVerseCard />
      </div>
      <section className="mx-auto mt-8 w-full px-4 pb-8" aria-labelledby="recently-added-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h1 id="recently-added-heading" className="text-2xl font-bold">Recently Added</h1>
          <Link href="/songs" className="shrink-0 text-sm font-semibold text-[#1B3764] hover:text-[#4C5F7C] hover:underline">
            See All
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recentlyAddedSongs.map((song) => (
            <SongCard key={song.title} {...song} />
          ))}
        </div>
      </section>
      <section className="mx-auto mt-8 w-full px-4 pb-8" aria-labelledby="my-favorites-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="my-favorites-heading" className="text-2xl font-bold">My Favorites</h2>
          <Link href="/favorites" className="shrink-0 text-sm font-semibold text-[#1B3764] hover:text-[#4C5F7C] hover:underline">
            View All
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {favoriteSongs.map((song) => (
            <FavoriteSongCard key={song.title} {...song} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home