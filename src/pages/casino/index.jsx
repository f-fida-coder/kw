"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import {
    Home,
    Star,
    Flame,
    Zap,
    Video,
    Tv,
    Spade,
    Sparkles,
    ShoppingCart,
    Building,
    Search,
    ChevronDown,
} from "lucide-react"
import { getGamesByCategory, getProviders } from "../../utils/gamesDatabase"
import AllSlidersSection from "../../components/AllSlidersSection"
import Footer from "../../components/Footer"
import { GameCard } from "../../components/cards/gameCard"


const CasinoPage = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState("lobby")
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedProvider, setSelectedProvider] = useState("All")
    const [sortBy, setSortBy] = useState("Popular")

    const tabs = [
        { id: "lobby", label: "Lobby", icon: Home },
        { id: "originals", label: "Bestplan Originals", icon: Star },
        { id: "hot", label: "Hot Games", icon: Flame },
        { id: "slots", label: "Slots", icon: Zap },
        { id: "live", label: "Live Casino", icon: Video },
        { id: "shows", label: "Game Shows", icon: Tv },
        { id: "table", label: "Table Games", icon: Spade },
        { id: "new", label: "New Releases", icon: Sparkles },
        { id: "feature", label: "Feature Buy-in", icon: ShoppingCart },
        { id: "providers", label: "Providers", icon: Building },
    ]

    // Handle tab changes from URL params
    useEffect(() => {
        const tabFromUrl = searchParams.get("tab")
        if (tabFromUrl && tabs.find((tab) => tab.id === tabFromUrl)) {
            setActiveTab(tabFromUrl)
        } else {
            setActiveTab("lobby")
        }
    }, [searchParams])

    // Handle tab change
    const handleTabChange = (tabId) => {
        setActiveTab(tabId)
        setSearchParams({ tab: tabId })
        setSearchQuery("")
        setSelectedProvider("All")
    }

    // Get filtered games
    const getFilteredGames = () => {
        let games = getGamesByCategory(activeTab)

        // Filter by search query
        if (searchQuery.trim()) {
            games = games.filter(
                (game) =>
                    game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    game.provider.toLowerCase().includes(searchQuery.toLowerCase()),
            )
        }

        // Filter by provider
        if (selectedProvider !== "All") {
            games = games.filter((game) => game.provider === selectedProvider)
        }

        // Sort games
        switch (sortBy) {
            case "Popular":
                return games.sort((a, b) => b.players - a.players)
            case "Newest":
                return games.sort((a, b) => b.id - a.id)
            case "A-Z":
                return games.sort((a, b) => a.name.localeCompare(b.name))
            case "Z-A":
                return games.sort((a, b) => b.name.localeCompare(a.name))
            default:
                return games
        }
    }

    const filteredGames = getFilteredGames()
    const providers = getProviders()

    return (
        <div className="min-h-screen  text-white">
            {/* Hero Banner */}
            <div className="relative bg-gradient-to-r from-green-600 via-green-700 to-green-800 mx-6 mt-6 rounded-2xl overflow-hidden">
                <div className="relative z-10 flex items-center justify-between p-8">
                    <div className="flex items-center space-x-8">
                        <div className="relative">
                            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center relative">
                                <div className="w-20 h-20 bg-gradient-to-br from-green-300 to-green-500 rounded-full flex items-center justify-center">
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                        <span className="text-green-600 font-bold text-xl">B</span>
                                    </div>
                                </div>
                                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                                    <div className="w-8 h-6 bg-yellow-400 rounded-t-lg relative">
                                        <div className="absolute top-0 left-1 w-1 h-2 bg-yellow-500"></div>
                                        <div className="absolute top-0 left-3 w-1 h-3 bg-yellow-500"></div>
                                        <div className="absolute top-0 right-3 w-1 h-3 bg-yellow-500"></div>
                                        <div className="absolute top-0 right-1 w-1 h-2 bg-yellow-500"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-white">
                            <h1 className="text-4xl font-bold mb-4">Stay Untamed</h1>
                            <p className="text-lg mb-2">Sign Up & Get</p>
                            <p className="text-3xl font-bold text-green-300 mb-2">UP TO $20,000.00</p>
                            <p className="text-lg mb-6">in Casino or Sports</p>
                            <button className="bg-green-400 hover:bg-green-500 text-black font-bold px-8 py-3 rounded-lg transition-colors">
                                Join Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="px-6 py-4">
                <div className="relative w-full">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search games"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-primary text-white pl-12 pr-4 py-3 rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none"
                    />
                </div>
            </div>

            {/* Tabs Navigation */}
            <div className="px-6 py-2">
                <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-md whitespace-nowrap transition-colors ${activeTab === tab.id
                                ? "bg-secondary text-white"
                                : "bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white"
                                }`}
                        >
                            <tab.icon className="w-4 h-4 text-green" />
                            <span className="text-sm font-medium">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Filters */}

            <div className="px-6 py-4 flex items-center space-x-4">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">

                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-secondary text-white px-3 py-3 min-w-[200px] rounded border border-gray-600 focus:border-green-500 focus:outline-none appearance-none pr-6 text-sm"
                            >
                                <option value="Popular">Popular</option>
                                <option value="Newest">Newest</option>
                                <option value="A-Z">A-Z</option>
                                <option value="Z-A">Z-A</option>
                            </select>
                            <ChevronDown className="absolute right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex items-center space-x-2">

                        <div className="relative">
                            <select
                                value={selectedProvider}
                                onChange={(e) => setSelectedProvider(e.target.value)}
                                className="bg-secondary min-w-[200px] text-white px-3 py-3 rounded border border-gray-600 focus:border-green-500 focus:outline-none appearance-none pr-6 text-sm"
                            >
                                <option value="All">All</option>
                                {providers.map((provider) => (
                                    <option key={provider} value={provider}>
                                        {provider}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                <div className="text-gray-400 text-sm">{filteredGames.length} games found</div>
            </div>

            {/* Games Grid */}
            {activeTab == 'lobby' ?
                <>
                    <AllSlidersSection />
                </>
                :
                <div className="px-6 pb-8">
                    {filteredGames.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                            {filteredGames.map((game) => (
                                <GameCard key={game.id} game={game} showDealer={true} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="text-gray-400 text-lg mb-2">No games found</div>
                            <div className="text-gray-500 text-sm">
                                {searchQuery ? `No results for "${searchQuery}"` : "Try adjusting your filters"}
                            </div>
                        </div>
                    )}
                </div>
            }
            <Footer />
        </div>
    )
}

export default CasinoPage
