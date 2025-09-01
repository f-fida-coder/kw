"use client"

import { useState, useMemo } from "react"
import { img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22, img23, img24, img25, img26, img27, img28, img29, img30 } from "../../assets"

import {
    X,
    Search,
    ChevronDown,
    Gamepad2,
    Star,
    Flame,
    Zap,
    Video,
    Spade,
    Sparkles,
    ShoppingCart,
    Building,
    Crown,
} from "lucide-react"
import { GameCard } from "../cards/gameCard"

const SearchModal = ({ isOpen, onClose }) => {
    const [activeCategory, setActiveCategory] = useState("All Games")
    const [sortBy, setSortBy] = useState("Popular")
    const [provider, setProvider] = useState("All")
    const [searchQuery, setSearchQuery] = useState("")

    const categories = [
        { id: "all", label: "All Games", icon: Gamepad2 },
        { id: "originals", label: "Bestplan Originals", icon: Star },
        { id: "hot", label: "Hot Games", icon: Flame },
        { id: "slots", label: "Slots", icon: Zap },
        { id: "live", label: "Live Casino", icon: Video },
        { id: "table", label: "Table Game", icon: Spade },
        { id: "new", label: "New Releases", icon: Sparkles },
        // { id: "feature", label: "Feature Buy-in", icon: ShoppingCart },
        // { id: "providers", label: "Providers", icon: Building },
        // { id: "picks", label: "Top Picks", icon: Crown },
    ]

    // Complete game database with categories (updated with Bestplan)
    const allGames = {
        "All Games": [
            {
                id: 1,
                name: "CRASH",
                provider: "BESTPLAN",
                players: 2211,
                multiplier: "999x",
                bgColor: "from-purple-600 to-purple-800",
                category: "originals",
                icon: img1,
            },
            {
                id: 2,
                name: "GATES OF OLYMPUS",
                provider: "Pragmatic",
                players: 252,
                bgColor: "from-yellow-600 to-orange-600",
                category: "slots",
                icon: img2,
            },
            {
                id: 3,
                name: "LIMBO",
                provider: "BESTPLAN",
                players: 528,
                multiplier: "500x",
                bgColor: "from-green-600 to-green-800",
                category: "originals",
                icon: img3,
            },
            {
                id: 4,
                name: "SWEET BONANZA 1000",
                provider: "Pragmatic",
                players: 78,
                bgColor: "from-pink-500 to-purple-600",
                category: "slots",
                icon: img4,
            },
            {
                id: 5,
                name: "PLINKO",
                provider: "BESTPLAN",
                players: 273,
                multiplier: "620x",
                bgColor: "from-blue-500 to-blue-700",
                category: "originals",
                icon: img5,
            },
            {
                id: 6,
                name: "MINE",
                provider: "BESTPLAN",
                players: 310,
                bgColor: "from-purple-700 to-purple-900",
                category: "originals",
                icon: img6,
            },
            {
                id: 7,
                name: "CRAZY TIME",
                provider: "Evolution",
                players: 68,
                bgColor: "from-red-600 to-pink-600",
                category: "live",
                isLive: true,
                icon: img7,
            },
            {
                id: 8,
                name: "TOWER LEGEND",
                provider: "BESTPLAN",
                players: 394,
                bgColor: "from-orange-600 to-yellow-600",
                category: "originals",
                icon: img8,
            },
            {
                id: 9,
                name: "SHOWDOWN SALOON",
                provider: "Pragmatic",
                players: 340,
                badge: "Bonus Buy",
                bgColor: "from-amber-600 to-orange-700",
                category: "feature",
                icon: img9,
            },
            {
                id: 10,
                name: "SUGAR RUSH 1000",
                provider: "Pragmatic",
                players: 98,
                bgColor: "from-purple-500 to-pink-500",
                category: "slots",
                icon: img10,
            },
            {
                id: 11,
                name: "CLASSIC DICE",
                provider: "BESTPLAN",
                players: 172,
                bgColor: "from-green-500 to-teal-600",
                category: "table",
                icon: img11,
            },
            {
                id: 12,
                name: "KENO",
                provider: "BESTPLAN",
                players: 192,
                bgColor: "from-orange-500 to-red-600",
                category: "originals",
                icon: img12,
            },
            {
                id: 13,
                name: "LIVE BLACKJACK",
                provider: "Evolution",
                players: 445,
                bgColor: "from-gray-700 to-gray-900",
                category: "live",
                isLive: true,
                icon: img13,
            },
            {
                id: 14,
                name: "LIVE ROULETTE",
                provider: "Evolution",
                players: 623,
                bgColor: "from-red-700 to-red-900",
                category: "live",
                isLive: true,
                icon: img14,
            },
            {
                id: 15,
                name: "BACCARAT",
                provider: "Evolution",
                players: 234,
                bgColor: "from-blue-700 to-blue-900",
                category: "table",
                icon: img15,
            },
            {
                id: 16,
                name: "POKER",
                provider: "BESTPLAN",
                players: 156,
                bgColor: "from-green-700 to-green-900",
                category: "table",
                icon: img16,
            },
            {
                id: 17,
                name: "BOOK OF DEAD",
                provider: "Play'n GO",
                players: 789,
                bgColor: "from-yellow-700 to-amber-800",
                category: "slots",
                isHot: true,
                icon: img17,
            },
            {
                id: 18,
                name: "REACTOONZ",
                provider: "Play'n GO",
                players: 567,
                bgColor: "from-cyan-600 to-blue-700",
                category: "slots",
                isHot: true,
                icon: img18,
            },
            {
                id: 19,
                name: "FIRE JOKER",
                provider: "Play'n GO",
                players: 432,
                bgColor: "from-red-600 to-orange-700",
                category: "slots",
                isHot: true,
                icon: img19,
            },
            {
                id: 20,
                name: "MOON PRINCESS",
                provider: "Play'n GO",
                players: 321,
                bgColor: "from-purple-600 to-pink-700",
                category: "slots",
                isNew: true,
                icon: img20,
            },
            {
                id: 21,
                name: "STARBURST",
                provider: "NetEnt",
                players: 654,
                bgColor: "from-purple-700 to-indigo-800",
                category: "slots",
                isNew: true,
                icon: img21,
            },
            {
                id: 22,
                name: "GONZO'S QUEST",
                provider: "NetEnt",
                players: 543,
                bgColor: "from-green-700 to-teal-800",
                category: "slots",
                isNew: true,
                icon: img22,
            },
            {
                id: 23,
                name: "DICE DUEL",
                provider: "BESTPLAN",
                players: 287,
                bgColor: "from-indigo-600 to-purple-700",
                category: "originals",
                icon: img23,
            },
            {
                id: 24,
                name: "WHEEL OF FORTUNE",
                provider: "BESTPLAN",
                players: 198,
                bgColor: "from-yellow-600 to-orange-700",
                category: "originals",
                icon: img24,
            },
            {
                id: 25,
                name: "SWEET BONANZA",
                provider: "Pragmatic",
                players: 678,
                bgColor: "from-pink-600 to-purple-700",
                category: "slots",
                isHot: true,
                icon: img25,
            },
            {
                id: 26,
                name: "LIVE BACCARAT",
                provider: "Evolution",
                players: 334,
                bgColor: "from-blue-600 to-indigo-700",
                category: "live",
                isLive: true,
                icon: img26,
            },
            {
                id: 27,
                name: "LIGHTNING ROULETTE",
                provider: "Evolution",
                players: 456,
                bgColor: "from-yellow-600 to-orange-700",
                category: "live",
                isLive: true,
                icon: img27,
            },
            {
                id: 28,
                name: "DREAM CATCHER",
                provider: "Evolution",
                players: 234,
                bgColor: "from-purple-600 to-pink-700",
                category: "live",
                isLive: true,
                icon: img28,
            },
            {
                id: 29,
                name: "BLACKJACK CLASSIC",
                provider: "BESTPLAN",
                players: 298,
                bgColor: "from-gray-600 to-gray-800",
                category: "table",
                icon: img29,
            },
            {
                id: 30,
                name: "ROULETTE ROYAL",
                provider: "BESTPLAN",
                players: 187,
                bgColor: "from-red-600 to-red-800",
                category: "table",
                icon: img30,
            },
        ],
        "Bestplan Originals": [
            {
                id: 1,
                name: "CRASH",
                provider: "BESTPLAN",
                players: 2211,
                multiplier: "999x",
                bgColor: "from-purple-600 to-purple-800",
                icon: img1,
            },
            {
                id: 3,
                name: "LIMBO",
                provider: "BESTPLAN",
                players: 528,
                multiplier: "500x",
                bgColor: "from-green-600 to-green-800",
                icon: img3,
            },
            {
                id: 5,
                name: "PLINKO",
                provider: "BESTPLAN",
                players: 273,
                multiplier: "620x",
                bgColor: "from-blue-500 to-blue-700",
                icon: img5,
            },
            {
                id: 6,
                name: "MINE",
                provider: "BESTPLAN",
                players: 310,
                bgColor: "from-purple-700 to-purple-900",
                icon: img6,
            },
            {
                id: 8,
                name: "TOWER LEGEND",
                provider: "BESTPLAN",
                players: 394,
                bgColor: "from-orange-600 to-yellow-600",
                icon: img8,
            },
            {
                id: 12,
                name: "KENO",
                provider: "BESTPLAN",
                players: 192,
                bgColor: "from-orange-500 to-red-600",
                icon: img12,
            },
            {
                id: 16,
                name: "POKER",
                provider: "BESTPLAN",
                players: 156,
                bgColor: "from-green-700 to-green-900",
                icon: img16,
            },
            {
                id: 23,
                name: "DICE DUEL",
                provider: "BESTPLAN",
                players: 287,
                bgColor: "from-indigo-600 to-purple-700",
                icon: img23,
            },
            {
                id: 24,
                name: "WHEEL OF FORTUNE",
                provider: "BESTPLAN",
                players: 198,
                bgColor: "from-yellow-600 to-orange-700",
                icon: img24,
            },
        ],
        "Hot Games": [
            {
                id: 17,
                name: "BOOK OF DEAD",
                provider: "Play'n GO",
                players: 789,
                bgColor: "from-yellow-700 to-amber-800",
                isHot: true,
                icon: img17,
            },
            {
                id: 18,
                name: "REACTOONZ",
                provider: "Play'n GO",
                players: 567,
                bgColor: "from-cyan-600 to-blue-700",
                isHot: true,
                icon: img18,
            },
            {
                id: 19,
                name: "FIRE JOKER",
                provider: "Play'n GO",
                players: 432,
                bgColor: "from-red-600 to-orange-700",
                isHot: true,
                icon: img19,
            },
            {
                id: 1,
                name: "CRASH",
                provider: "BESTPLAN",
                players: 2211,
                multiplier: "999x",
                bgColor: "from-purple-600 to-purple-800",
                isHot: true,
                icon: img1,
            },
            {
                id: 2,
                name: "GATES OF OLYMPUS",
                provider: "Pragmatic",
                players: 252,
                bgColor: "from-yellow-600 to-orange-600",
                isHot: true,
                icon: img2,
            },
            {
                id: 25,
                name: "SWEET BONANZA",
                provider: "Pragmatic",
                players: 678,
                bgColor: "from-pink-600 to-purple-700",
                isHot: true,
                icon: img25,
            },
        ],
        Slots: [
            {
                id: 2,
                name: "GATES OF OLYMPUS",
                provider: "Pragmatic",
                players: 252,
                bgColor: "from-yellow-600 to-orange-600",
                icon: img2,
            },
            {
                id: 4,
                name: "SWEET BONANZA 1000",
                provider: "Pragmatic",
                players: 78,
                bgColor: "from-pink-500 to-purple-600",
                icon: img4,
            },
            {
                id: 10,
                name: "SUGAR RUSH 1000",
                provider: "Pragmatic",
                players: 98,
                bgColor: "from-purple-500 to-pink-500",
                icon: img10,
            },
            {
                id: 17,
                name: "BOOK OF DEAD",
                provider: "Play'n GO",
                players: 789,
                bgColor: "from-yellow-700 to-amber-800",
                icon: img17,
            },
            {
                id: 18,
                name: "REACTOONZ",
                provider: "Play'n GO",
                players: 567,
                bgColor: "from-cyan-600 to-blue-700",
                icon: img18,
            },
            {
                id: 19,
                name: "FIRE JOKER",
                provider: "Play'n GO",
                players: 432,
                bgColor: "from-red-600 to-orange-700",
                icon: img19,
            },
            {
                id: 20,
                name: "MOON PRINCESS",
                provider: "Play'n GO",
                players: 321,
                bgColor: "from-purple-600 to-pink-700",
                icon: img20,
            },
            {
                id: 21,
                name: "STARBURST",
                provider: "NetEnt",
                players: 654,
                bgColor: "from-purple-700 to-indigo-800",
                icon: img21,
            },
            {
                id: 22,
                name: "GONZO'S QUEST",
                provider: "NetEnt",
                players: 543,
                bgColor: "from-green-700 to-teal-800",
                icon: img22,
            },
        ],
        "Live Casino": [
            {
                id: 7,
                name: "CRAZY TIME",
                provider: "Evolution",
                players: 68,
                bgColor: "from-red-600 to-pink-600",
                isLive: true,
                icon: img7,
            },
            {
                id: 13,
                name: "LIVE BLACKJACK",
                provider: "Evolution",
                players: 445,
                bgColor: "from-gray-700 to-gray-900",
                isLive: true,
                icon: img13,
            },
            {
                id: 14,
                name: "LIVE ROULETTE",
                provider: "Evolution",
                players: 623,
                bgColor: "from-red-700 to-red-900",
                isLive: true,
                icon: img14,
            },
            {
                id: 26,
                name: "LIVE BACCARAT",
                provider: "Evolution",
                players: 334,
                bgColor: "from-blue-600 to-indigo-700",
                isLive: true,
                icon: img26,
            },
            {
                id: 27,
                name: "LIGHTNING ROULETTE",
                provider: "Evolution",
                players: 456,
                bgColor: "from-yellow-600 to-orange-700",
                isLive: true,
                icon: img27,
            },
            {
                id: 28,
                name: "DREAM CATCHER",
                provider: "Evolution",
                players: 234,
                bgColor: "from-purple-600 to-pink-700",
                isLive: true,
                icon: img28,
            },
        ],
        "Table Game": [
            {
                id: 11,
                name: "CLASSIC DICE",
                provider: "BESTPLAN",
                players: 172,
                bgColor: "from-green-500 to-teal-600",
                icon: img11,
            },
            {
                id: 15,
                name: "BACCARAT",
                provider: "Evolution",
                players: 234,
                bgColor: "from-blue-700 to-blue-900",
                icon: img15,
            },
            {
                id: 16,
                name: "POKER",
                provider: "BESTPLAN",
                players: 156,
                bgColor: "from-green-700 to-green-900",
                icon: img16,
            },
            {
                id: 29,
                name: "BLACKJACK CLASSIC",
                provider: "BESTPLAN",
                players: 298,
                bgColor: "from-gray-600 to-gray-800",
                icon: img29,
            },
            {
                id: 30,
                name: "ROULETTE ROYAL",
                provider: "BESTPLAN",
                players: 187,
                bgColor: "from-red-600 to-red-800",
                icon: img30,
            },
        ],
        "New Releases": [
            {
                id: 20,
                name: "MOON PRINCESS",
                provider: "Play'n GO",
                players: 321,
                bgColor: "from-purple-600 to-pink-700",
                isNew: true,
                icon: img20,
            },
            {
                id: 21,
                name: "STARBURST",
                provider: "NetEnt",
                players: 654,
                bgColor: "from-purple-700 to-indigo-800",
                isNew: true,
                icon: img21,
            },
            {
                id: 22,
                name: "GONZO'S QUEST",
                provider: "NetEnt",
                players: 543,
                bgColor: "from-green-700 to-teal-800",
                isNew: true,
                icon: img22,
            },
            {
                id: 31,
                name: "WILD WEST GOLD",
                provider: "Pragmatic",
                players: 432,
                bgColor: "from-yellow-700 to-orange-800",
                isNew: true,
                icon: img9,
            },
            {
                id: 32,
                name: "WOLF GOLD",
                provider: "Pragmatic",
                players: 345,
                bgColor: "from-orange-600 to-red-700",
                isNew: true,
                icon: img4,
            },
        ],
        "Feature Buy-in": [
            {
                id: 9,
                name: "SHOWDOWN SALOON",
                provider: "Pragmatic",
                players: 340,
                badge: "Bonus Buy",
                bgColor: "from-amber-600 to-orange-700",
                icon: img9,
            },
            {
                id: 33,
                name: "BONUS BUY SLOTS",
                provider: "Pragmatic",
                players: 234,
                badge: "Bonus Buy",
                bgColor: "from-green-600 to-teal-700",
                icon: img10,
            },
            {
                id: 34,
                name: "FEATURE DROP",
                provider: "NetEnt",
                players: 187,
                badge: "Bonus Buy",
                bgColor: "from-purple-600 to-indigo-700",
                icon: img21,
            },
        ],
        Providers: [
            {
                id: 35,
                name: "PRAGMATIC PLAY",
                provider: "Pragmatic",
                players: 1234,
                bgColor: "from-blue-600 to-blue-800",
                isProvider: true,
                icon: img2,
            },
            {
                id: 36,
                name: "EVOLUTION",
                provider: "Evolution",
                players: 987,
                bgColor: "from-red-600 to-red-800",
                isProvider: true,
                icon: img7,
            },
            {
                id: 37,
                name: "PLAY'N GO",
                provider: "Play'n GO",
                players: 765,
                bgColor: "from-green-600 to-green-800",
                isProvider: true,
                icon: img17,
            },
            {
                id: 38,
                name: "NETENT",
                provider: "NetEnt",
                players: 543,
                bgColor: "from-purple-600 to-purple-800",
                isProvider: true,
                icon: img21,
            },
            {
                id: 39,
                name: "BESTPLAN",
                provider: "BESTPLAN",
                players: 2345,
                bgColor: "from-orange-600 to-orange-800",
                isProvider: true,
                icon: img1,
            },
        ],
        "Top Picks": [
            {
                id: 1,
                name: "CRASH",
                provider: "BESTPLAN",
                players: 2211,
                multiplier: "999x",
                bgColor: "from-purple-600 to-purple-800",
                isTopPick: true,
                icon: img1,
            },
            {
                id: 17,
                name: "BOOK OF DEAD",
                provider: "Play'n GO",
                players: 789,
                bgColor: "from-yellow-700 to-amber-800",
                isTopPick: true,
                icon: img17,
            },
            {
                id: 14,
                name: "LIVE ROULETTE",
                provider: "Evolution",
                players: 623,
                bgColor: "from-red-700 to-red-900",
                isTopPick: true,
                icon: img14,
            },
            {
                id: 21,
                name: "STARBURST",
                provider: "NetEnt",
                players: 654,
                bgColor: "from-purple-700 to-indigo-800",
                isTopPick: true,
                icon: img21,
            },
        ],
    }

    // Get all unique providers (updated with BESTPLAN)
    const allProviders = ["All", ...new Set(allGames["All Games"].map((game) => game.provider))]

    // Filter and sort games based on current selections
    const filteredAndSortedGames = useMemo(() => {
        let games = allGames[activeCategory] || []

        // Filter by search query
        if (searchQuery.trim()) {
            games = games.filter(
                (game) =>
                    game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    game.provider.toLowerCase().includes(searchQuery.toLowerCase()),
            )
        }

        // Filter by provider
        if (provider !== "All") {
            games = games.filter((game) => game.provider === provider)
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
    }, [activeCategory, searchQuery, provider, sortBy])

    const handleCategoryChange = (category) => {
        setActiveCategory(category)
        setSearchQuery("") // Clear search when changing category
        setProvider("All") // Reset provider filter
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black bg-secondary bg-opacity-[0.9]  items-start z-50">
            <div className=" max-w-7xl mx-auto h-[100vh]  flex flex-col ">
                {/* Header */}
                <div className=" p-6 ">
                    <h2 className="text-white text-lg text-center font-bold">Explore</h2>
                    <button onClick={onClose} className="text-gray-400 fixed top-4 right-4 hover:text-white transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <div className="overflow-y-auto">
                    {/* Search and Filters */}
                    <div className="px-6  flex-shrink-0  ">
                        <div className="flex items-center space-x-4 mb-6">
                            {/* Category Dropdown */}
                            <div className="relative">
                                <select
                                    value="Casino"
                                    className="bg-secondary text-white px-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none appearance-none pr-8"
                                >
                                    <option value="Casino">Casino</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Lottery">Lottery</option>
                                </select>
                                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                            </div>

                            {/* Search Bar */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search games"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-secondary text-white pl-10 pr-4 py-2 rounded-lg border border-gray-600 focus:border-green-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Category Tabs */}
                        <div className="flex flex-wrap gap-2 mb-2 overflow-x-auto pb-2">
                            {categories.map((category) => {
                                const IconComponent = category.icon
                                return (
                                    <button
                                        key={category.id}
                                        onClick={() => handleCategoryChange(category.label)}
                                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${activeCategory === category.label
                                            ? "bg-green-500 text-white"
                                            : "bg-secondary text-gray-300 hover:bg-gray-600"
                                            }`}
                                    >
                                        <IconComponent className="w-4 h-4" />
                                        <span>{category.label}</span>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Sort and Provider Filters */}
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
                                        value={provider}
                                        onChange={(e) => setProvider(e.target.value)}
                                        className="bg-secondary min-w-[200px] text-white px-3 py-3 rounded border border-gray-600 focus:border-green-500 focus:outline-none appearance-none pr-6 text-sm"
                                    >
                                        {allProviders.map((prov) => (
                                            <option key={prov} value={prov}>
                                                {prov}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="absolute right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Games Grid - Scrollable */}
                    <div className="flex-1">
                        <div className="p-6">
                            {filteredAndSortedGames.length > 0 ? (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                    {filteredAndSortedGames.map((game) => (
                                        // <div
                                        //     key={`${game.id}-${activeCategory}`}
                                        //     className="bg-secondary rounded-lg overflow-hidden hover:bg-gray-600 transition-colors cursor-pointer group"
                                        // >
                                        //     <div className={`relative h-32 bg-gradient-to-br ${game.bgColor} flex items-center justify-center`}>
                                        //         {game.multiplier && (
                                        //             <div className="absolute top-2 left-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">
                                        //                 {game.multiplier}
                                        //             </div>
                                        //         )}
                                        //         {game.badge && (
                                        //             <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        //                 {game.badge}
                                        //             </div>
                                        //         )}
                                        //         {game.isLive && (
                                        //             <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center">
                                        //                 <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                                        //                 LIVE
                                        //             </div>
                                        //         )}
                                        //         {game.isHot && (
                                        //             <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        //                 HOT
                                        //             </div>
                                        //         )}
                                        //         {game.isNew && (
                                        //             <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        //                 NEW
                                        //             </div>
                                        //         )}
                                        //         <span className="text-white font-bold text-center text-sm px-2">{game.name}</span>
                                        //         <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                                        //             <button className="bg-green-500 text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                        //                 Play
                                        //             </button>
                                        //         </div>
                                        //     </div>
                                        //     <div className="p-3">
                                        //         <div className="flex items-center justify-between text-xs">
                                        //             <span className="text-gray-400">{game.provider}</span>
                                        //             <div className="flex items-center text-gray-400">
                                        //                 <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                                        //                 <span>{game.players}</span>
                                        //             </div>
                                        //         </div>
                                        //     </div>
                                        // </div>
                                        <GameCard key={game.id} game={game} />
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
                    </div>
                </div>

            </div>
        </div>
    )
}

export default SearchModal
