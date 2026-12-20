import { Search } from "lucide-react"

const SearchBar = () => {
    return(
        <form
        autoComplete="off"
        role="search"
        className="relative flex items-center w-full min-h-12 rounded-2xl bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-outline dark:border-dark-outline px-4 gap-3 focus-within:ring-1 focus-within:ring-gold transition-shadow duration-150"
      >
        <Search
          className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
          aria-hidden="true"
        />
        <input
          id="song-search"
          type="search"
          aria-label="Search songs or lyrics"
          placeholder="Search songs or lyrics"
          className="w-full bg-transparent border-0 p-0 text-[16px] leading-6 text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:ring-0 focus:outline-none"
        />
        
          {/* <button
            type="button"
            aria-label="Clear search"
            className="inline-flex items-center justify-center w-9 h-9 -mr-1.5 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-chip dark:hover:bg-dark-chip transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button> */}
        
      </form>
    )
}

export default SearchBar