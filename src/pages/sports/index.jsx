"use client"
import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "react-router-dom"
import {
    Home,
    Radio,
    Star,
    Globe,
    Trophy,
    Target,
    Zap,
    Shield,
    Activity,
    Award,
    Search,
    Users,
    Clock,
    TrendingUp,
    Play,
    X,
    Crown,
    Grid3X3,
    List,
    Rss,
} from "lucide-react"
import { generateSportsData, getMatchesByCategory, getFeaturedMatches, searchMatches } from "../../utils/sportsDatabase"
import { chilsa, lisa, list_score } from "../../assets"
const SportsPage = () => {
    const [searchParams] = useSearchParams()
    const [activeTab, setActiveTab] = useState("highlights")
    const [activeSport, setActiveSport] = useState("soccer")
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedBets, setSelectedBets] = useState([])
    const [betSlipOpen, setBetSlipOpen] = useState(false)
    const [allMatches, setAllMatches] = useState([])

    // Top navigation sports
    const sportsNav = [
        { id: "home", icon: Home, label: "Home" },
        { id: "live", icon: Radio, label: "Live", badge: true },
        { id: "favorites", icon: Star, label: "Favorites" },
        { id: "soccer", icon: Trophy, label: "Soccer" },
        { id: "basketball", icon: Zap, label: "Basketball" },
        { id: "tennis", icon: Target, label: "Tennis" },
        { id: "cricket", icon: Shield, label: "Cricket" },
        { id: "american-football", icon: Trophy, label: "American Football" },
        { id: "ice-hockey", icon: Activity, label: "Ice Hockey" },
        { id: "baseball", icon: Award, label: "Baseball" },
        { id: "handball", icon: Trophy, label: "Handball" },
        { id: "racing", icon: Activity, label: "Racing" },
    ]

    // Secondary navigation tabs
    const secondaryTabs = [
        { id: "highlights", label: "HIGHLIGHTS", icon: Grid3X3 },
        { id: "event-builder", label: "EVENT BUILDER", icon: List },
        { id: "bets-feed", label: "BETS FEED", icon: Rss },
    ]

    // Initialize matches data
    useEffect(() => {
        const matches = generateSportsData()
        setAllMatches(matches)
    }, [])

    // Handle URL parameters
    useEffect(() => {
        const sportFromUrl = searchParams.get("tabs")
        const tabFromUrl = searchParams.get("tab")

        if (sportFromUrl && sportsNav.find((sport) => sport.id === sportFromUrl)) {
            setActiveSport(sportFromUrl)
        }

        if (tabFromUrl && secondaryTabs.find((tab) => tab.id === tabFromUrl)) {
            setActiveTab(tabFromUrl)
        }
    }, [searchParams])

    // Memoized filtered matches
    const filteredMatches = useMemo(() => {
        const matches = getMatchesByCategory(activeSport, allMatches)
        return searchMatches(matches, searchQuery)
    }, [allMatches, activeSport, searchQuery])

    // Memoized featured matches
    const featuredMatches = useMemo(() => {
        return getFeaturedMatches(allMatches)
    }, [allMatches])

    const handleSportChange = (sportId) => {
        setActiveSport(sportId)
    }

    const addToBetSlip = (match, betType, odd) => {
        const bet = {
            id: `${match.id}-${betType}`,
            match: `${match.team1.name} vs ${match.team2.name}`,
            selection: betType,
            odd: odd,
            stake: 0,
        }

        setSelectedBets((prev) => {
            const existing = prev.find((b) => b.id === bet.id)
            if (existing) {
                return prev.filter((b) => b.id !== bet.id)
            }
            return [...prev, bet]
        })
        setBetSlipOpen(true)
    }

    return (
        <div className="min-h-screen  text-white">
            {/* Top Sports Navigation */}
            <div className=" border-b border-gray-700 px-6 py-3">
                <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide">
                    {sportsNav.map((sport) => (
                        <button
                            key={sport.id}
                            onClick={() => handleSportChange(sport.id)}
                            className={`flex items-center justify-center p-3 rounded-lg transition-colors relative ${activeSport === sport.id
                                ? "bg-green-500 text-white"
                                : "text-gray-400 hover:text-white hover:bg-gray-700"
                                }`}
                            title={sport.label}
                        >
                            <sport.icon className="w-5 h-5" />
                            {sport.badge && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>}
                        </button>
                    ))}

                    {/* Search Icon */}
                    <div className="ml-auto">
                        <button className="p-3 text-gray-400 hover:text-white transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Secondary Navigation */}
            <div className=" border-b border-gray-700 px-6">
                <div className="flex space-x-8">
                    {secondaryTabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${activeTab === tab.id
                                ? "border-orange-500 text-orange-500"
                                : "border-transparent text-gray-400 hover:text-white"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            <span className="text-sm font-medium">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Featured Matches Slider */}
            <FeaturedMatchesSlider matches={featuredMatches} />

            {/* Search Bar */}
            <div className="px-6 py-4">
                <div className="relative max-w-md">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search matches, teams..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-gray-800 text-white pl-12 pr-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                    />
                </div>
            </div>

            <div className="flex px-6 gap-6">
                {/* Main Content */}
                <div className="flex-1">
                    {/* Popular Section */}
                    <div className="py-4">
                        <div className="flex items-center space-x-2 mb-4">
                            <Crown className="w-5 h-5 text-orange-500" />
                            <h2 className="text-xl font-bold text-white">Popular</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
                            {filteredMatches.slice(0, 12).map((match) => (
                                <MatchCard key={match.id} match={match} onAddToBetSlip={addToBetSlip} selectedBets={selectedBets} />
                            ))}
                        </div>
                    </div>
                </div>

                {/* BetSlip Sidebar */}
                <BetSlip
                    isOpen={betSlipOpen}
                    onClose={() => setBetSlipOpen(false)}
                    selectedBets={selectedBets}
                    setSelectedBets={setSelectedBets}
                />
            </div>
        </div>
    )
}

// Featured Matches Slider Component
const FeaturedMatchesSlider = ({ matches }) => {
    if (!matches || matches.length === 0) return null

    return (
        <div className="relative mx-6 mt-6 rounded-2xl overflow-hidden">
            <div className="flex overflow-x-auto scrollbar-hide space-x-4">
                {matches.map((match) => (
                    <div
                        key={match.id}
                        className="min-w-full flex-shrink-0 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 rounded-xl overflow-hidden"
                        style={{
                            backgroundImage: `url(${list_score})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundBlendMode: "overlay",
                        }}
                    >
                        <div className="p-6">
                            <div className="flex items-center space-x-2 mb-4">
                                <Globe className="w-4 h-4 text-blue-300" />
                                <span className="text-blue-300 text-sm">{match.tournament}</span>
                                <span className="text-blue-300 text-sm">{match.time}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <img
                                        src={chilsa || "/placeholder.svg"}
                                        alt={match.team1.name}
                                        className="w-12 h-12 rounded-full bg-white"
                                    />
                                    <div className="text-white">
                                        <h3 className="font-bold text-lg">{match.team1.name}</h3>
                                    </div>
                                </div>

                                <div className="text-center mx-4">
                                    <div className="text-white text-lg font-bold mb-2">VS</div>
                                    {match.status === "live" && (
                                        <div className="bg-red-500 text-white text-xs px-2 py-1 rounded flex items-center">
                                            <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                                            LIVE
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center space-x-4">
                                    <div className="text-white text-right">
                                        <h3 className="font-bold text-lg">{match.team2.name}</h3>
                                    </div>
                                    <img
                                        src={lisa || "/placeholder.svg"}
                                        alt={match.team2.name}
                                        className="w-12 h-12 rounded-full bg-white"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-3 gap-4">
                                <div className="bg-gray-800 bg-opacity-80 rounded-lg p-3 text-center">
                                    <div className="text-gray-400 text-xs mb-1">1</div>
                                    <div className="text-white font-bold text-xl">{match.odds.win}</div>
                                </div>

                                {match.odds.draw && (
                                    <div className="bg-gray-800 bg-opacity-80 rounded-lg p-3 text-center">
                                        <div className="text-gray-400 text-xs mb-1">draw</div>
                                        <div className="text-white font-bold text-xl">{match.odds.draw}</div>
                                    </div>
                                )}

                                <div className="bg-gray-800 bg-opacity-80 rounded-lg p-3 text-center">
                                    <div className="text-gray-400 text-xs mb-1">2</div>
                                    <div className="text-white font-bold text-xl">{match.odds.lose}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// Match Card Component
const MatchCard = ({ match, onAddToBetSlip, selectedBets }) => {
    const isSelected = (betType) => {
        return selectedBets.some((bet) => bet.id === `${match.id}-${betType}`)
    }

    return (
        <div className=" rounded-lg border border-gray-700 overflow-hidden">
            <div className="p-4">
                {/* Match Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        <Globe className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-400 text-xs">{match.tournament}</span>
                    </div>
                    <div className="text-gray-400 text-xs flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {match.time}
                    </div>
                </div>

                {/* Teams */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                        <img
                            src={chilsa || "/placeholder.svg"}
                            alt={match.team1.name}
                            className="w-8 h-8 rounded-full bg-white"
                        />
                        <span className="text-white font-medium text-sm">{match.team1.name}</span>
                    </div>

                    {match.status === "live" && (
                        <div className="text-center">
                            <div className="text-lg font-bold text-white mb-1">{match.score}</div>
                            <div className="text-xs text-green-500">{match.minute}</div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                        <img
                            src={lisa || "/placeholder.svg"}
                            alt={match.team2.name}
                            className="w-8 h-8 rounded-full bg-white"
                        />
                        <span className="text-white font-medium text-sm">{match.team2.name}</span>
                    </div>

                    {match.status === "live" && (
                        <div className="bg-red-500 text-white text-xs px-2 py-1 rounded flex items-center">
                            <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                            LIVE
                        </div>
                    )}
                </div>

                {/* Betting Options */}
                <div className="grid grid-cols-3 gap-2">
                    <button
                        onClick={() => onAddToBetSlip(match, "1", match.odds.win)}
                        className={`py-2 px-3 rounded text-center transition-colors ${isSelected("1") ? "bg-green-500 text-white" : "bg-gray-700 text-white hover:bg-gray-600"
                            }`}
                    >
                        <div className="text-xs opacity-70 mb-1">1</div>
                        <div className="font-bold">{match.odds.win}</div>
                    </button>

                    {match.odds.draw ? (
                        <button
                            onClick={() => onAddToBetSlip(match, "X", match.odds.draw)}
                            className={`py-2 px-3 rounded text-center transition-colors ${isSelected("X") ? "bg-green-500 text-white" : "bg-gray-700 text-white hover:bg-gray-600"
                                }`}
                        >
                            <div className="text-xs opacity-70 mb-1">draw</div>
                            <div className="font-bold">{match.odds.draw}</div>
                        </button>
                    ) : (
                        <div></div>
                    )}

                    <button
                        onClick={() => onAddToBetSlip(match, "2", match.odds.lose)}
                        className={`py-2 px-3 rounded text-center transition-colors ${isSelected("2") ? "bg-green-500 text-white" : "bg-gray-700 text-white hover:bg-gray-600"
                            }`}
                    >
                        <div className="text-xs opacity-70 mb-1">2</div>
                        <div className="font-bold">{match.odds.lose}</div>
                    </button>
                </div>
            </div>
        </div>
    )
}

// BetSlip Component
const BetSlip = ({ isOpen, onClose, selectedBets, setSelectedBets }) => {
    if (!isOpen) return null

    const removeBet = (betId) => {
        setSelectedBets((prev) => prev.filter((bet) => bet.id !== betId))
    }

    const updateStake = (betId, stake) => {
        setSelectedBets((prev) =>
            prev.map((bet) => (bet.id === betId ? { ...bet, stake: Number.parseFloat(stake) || 0 } : bet)),
        )
    }

    const totalOdds = selectedBets.reduce((acc, bet) => acc * bet.odd, 1)
    const totalStake = selectedBets.reduce((acc, bet) => acc + bet.stake, 0)
    const potentialWin = totalStake * totalOdds

    return (
        <div className="fixed right-6 bottom-6 w-80 bg-green-500 rounded-lg overflow-hidden">
            <div className="bg-gray-800 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <TrendingUp className="w-5 h-5 text-white" />
                        <h3 className="text-lg font-bold text-white">Betslip</h3>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex items-center justify-between mt-2">
                    <div className="text-white">
                        <span className="text-sm">{selectedBets.length} Selections</span>
                    </div>
                    <div className="flex items-center">
                        <span className="text-white text-sm mr-2">QUICK BET</span>
                        <div className="w-10 h-5 bg-gray-700 rounded-full relative">
                            <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-green-500 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

            {selectedBets.length === 0 ? (
                <div className="text-center py-8 bg-gray-900">
                    <Trophy className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-400">No bets selected</p>
                </div>
            ) : (
                <div className="bg-gray-900 p-4 space-y-3">
                    {selectedBets.map((bet) => (
                        <div key={bet.id} className="bg-gray-800 rounded p-3">
                            <div className="flex items-center justify-between mb-1">
                                <div className="text-sm text-gray-300 flex items-center">
                                    <Users className="w-3 h-3 mr-1" />
                                    {bet.match}
                                </div>
                                <button onClick={() => removeBet(bet.id)} className="text-gray-400 hover:text-white">
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                            <div className="text-white font-medium">{bet.selection}</div>
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-green-400 font-bold flex items-center">
                                    <TrendingUp className="w-3 h-3 mr-1" />
                                    {bet.odd}
                                </span>
                                <input
                                    type="number"
                                    placeholder="Stake"
                                    value={bet.stake || ""}
                                    onChange={(e) => updateStake(bet.id, e.target.value)}
                                    className="w-20 bg-gray-700 text-white px-2 py-1 rounded text-sm"
                                />
                            </div>
                        </div>
                    ))}

                    {/* Bet Summary */}
                    <div className="bg-gray-700 rounded p-3 text-sm">
                        <div className="flex justify-between mb-1">
                            <span className="text-gray-300">Total Odds:</span>
                            <span className="text-white font-bold">{totalOdds.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-1">
                            <span className="text-gray-300">Total Stake:</span>
                            <span className="text-white">${totalStake.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-300">Potential Win:</span>
                            <span className="text-green-400 font-bold">${potentialWin.toFixed(2)}</span>
                        </div>
                    </div>

                    <button className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center">
                        <Play className="w-4 h-4 mr-2" />
                        Place Bet
                    </button>
                </div>
            )}
        </div>
    )
}

export default SportsPage
