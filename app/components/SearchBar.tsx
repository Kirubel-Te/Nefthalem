import { Search , X } from "lucide-react"

const SearchBar = () => {
    return(
        <form
        autoComplete="off"
        role="search"
        className="relative flex items-center w-full min-h-12 rounded-2xl bg-[#F6F8FC]  border border-[#DCE3F0] px-4 gap-3 focus-within:ring-1 focus-within:ring-[#FFCA42] transition-shadow duration-150"
      >
        <Search
          className="w-5 h-5 text-[#4C5F7C] shrink-0"
          aria-hidden="true"
        />
        <input
          id="song-search"
          type="search"
          aria-label="Search songs or lyrics"
          placeholder="Search songs or lyrics"
          className="w-full bg-transparent border-0 p-0 text-[16px] leading-6 text-[#1B3764]  placeholder:text-[#4C5F7C] focus:ring-0 focus:outline-none"
        />
        
          {/* <button
            type="button"
            aria-label="Clear search"
            className="inline-flex items-center justify-center w-9 h-9 -mr-1.5 rounded-full text-[#4C5F7C] dark:text-[#A9B7CE] hover:bg-[#EDF0FF] dark:hover:bg-[#1E314B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCA42]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button> */}
        
      </form>
    )
}

export default SearchBar