import SearchBar from "./components/SearchBar"
import ScriptureVerseCard from "./components/ScriptureVerseCard"
import SongCard from "./components/SongCard"

const recentlyAddedSongs = [
  { title: "Nefthalem Anthem", genre: "Traditional", category: "Hymn", musicalKey: "D Major" },
  { title: "Amazing Grace", genre: "Gospel", category: "Worship", musicalKey: "G Major" },
  { title: "Be Thou My Vision", genre: "Hymn", category: "Traditional", musicalKey: "E-flat Major" },
]

const Home = () => {
  return (
    <main className="flex-1 text-[#1B3764]">
      <p className="mt-8 px-4 text-lg font-medium">Welcome back, Kirubel</p>
      <div className="mx-auto mt-4 w-full px-4">
        <SearchBar />
        <ScriptureVerseCard />
      </div>
      <section className="mx-auto mt-8 w-full px-4 pb-8" aria-labelledby="recently-added-heading">
        <h1 id="recently-added-heading" className="mb-4 text-2xl font-bold">
          Recently Added
        </h1>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recentlyAddedSongs.map((song) => (
            <SongCard key={song.title} {...song} />
          ))}
        </div>
      </section>
      <section className="mx-auto mt-8 w-full px-4 pb-8" aria-labelledby="my-favorites-heading">
        <h1 id="my-favorites-heading" className="mb-4 text-2xl font-bold">My Favorites</h1>
      </section>
    </main>
  );
}

export default Home