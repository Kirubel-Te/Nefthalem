import SearchBar from "../components/SearchBar"
const Songs = () => {
    return (
        <main className="flex-1 text-[#1B3764]">
            <p className="mt-8 px-4 text-3xl font-bold">Explore Songs You've Written so Far!</p>
            <div className="mx-auto mt-4 w-full px-4">
                <SearchBar />

            </div>
        </main>
    )
}

export default Songs