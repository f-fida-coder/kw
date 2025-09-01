import { Search } from "lucide-react"

const SearchBar = () => {
    return (
        <div className="px-6 py-4">
            <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search games"
                    className="w-full bg-primary text-white pl-12 pr-4 py-3 rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
                />
            </div>
        </div>
    )
}

export default SearchBar
