"use client"

import { useNavigate } from "react-router-dom"
import { Home, Search, Gamepad2, ArrowLeft, Dice1, Star, Zap } from "lucide-react"

const NotFoundPage = () => {
    const navigate = useNavigate()

    const quickLinks = [
        { label: "Home", path: "/", icon: Home },
        { label: "Casino", path: "/casino", icon: Gamepad2 },
        { label: "Bestplan Originals", path: "/casino?tab=originals", icon: Star },
        { label: "Hot Games", path: "/casino?tab=hot", icon: Zap },
    ]

    const handleGoBack = () => {
        navigate(-1)
    }

    const handleGoHome = () => {
        navigate("/")
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
            <div className="max-w-2xl mx-auto text-center">
                {/* 404 Animation */}
                <div className="relative mb-8">
                    {/* Large 404 Text */}
                    <div className="text-8xl md:text-9xl font-bold text-transparent bg-gradient-to-r from-green-400 to-green-600 bg-clip-text mb-4">
                        404
                    </div>

                    {/* Floating Dice Animation */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="relative">
                            <Dice1 className="w-16 h-16 text-green-500 animate-bounce" />
                            <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-0 left-1/4 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-0 right-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-300"></div>
                    <div className="absolute top-1/3 right-0 w-4 h-4 bg-purple-500 rounded-full animate-pulse delay-700"></div>
                </div>

                {/* Error Message */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Oops! Page Not Found</h1>
                    <p className="text-gray-400 text-lg mb-2">Looks like this page went on a winning streak and disappeared!</p>
                    <p className="text-gray-500">The page you're looking for doesn't exist or has been moved.</p>
                </div>

                {/* Bestplan Logo */}
                <div className="flex items-center justify-center mb-8">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-xl">B</span>
                    </div>
                    <span className="text-white font-bold text-2xl">BESTPLAN</span>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                    <button
                        onClick={handleGoBack}
                        className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Go Back</span>
                    </button>

                    <button
                        onClick={handleGoHome}
                        className="flex items-center justify-center space-x-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                    >
                        <Home className="w-5 h-5" />
                        <span>Go Home</span>
                    </button>
                </div>

                {/* Quick Links */}
                <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4 text-gray-300">Quick Links</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {quickLinks.map((link) => (
                            <button
                                key={link.path}
                                onClick={() => navigate(link.path)}
                                className="flex flex-col items-center space-y-2 p-4 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors group"
                            >
                                <link.icon className="w-6 h-6 text-green-500 group-hover:text-green-400 transition-colors" />
                                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{link.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Search Suggestion */}
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <div className="flex items-center justify-center mb-4">
                        <Search className="w-6 h-6 text-green-500 mr-2" />
                        <h3 className="text-lg font-semibold">Looking for something specific?</h3>
                    </div>
                    <p className="text-gray-400 mb-4">Try searching for games, or explore our popular categories</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                        <span className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-400 rounded-full text-sm">
                            Crash Games
                        </span>
                        <span className="px-3 py-1 bg-purple-500 bg-opacity-20 text-purple-400 rounded-full text-sm">
                            Live Casino
                        </span>
                        <span className="px-3 py-1 bg-yellow-500 bg-opacity-20 text-yellow-400 rounded-full text-sm">Slots</span>
                        <span className="px-3 py-1 bg-blue-500 bg-opacity-20 text-blue-400 rounded-full text-sm">
                            Sports Betting
                        </span>
                    </div>
                </div>

                {/* Fun Gaming Elements */}
                <div className="mt-8 text-gray-500 text-sm">
                    <p>Error Code: JACKPOT_NOT_FOUND</p>
                    <p className="mt-1">Better luck next time! 🎰</p>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {/* Floating Coins */}
                <div className="absolute top-1/4 left-10 w-8 h-8 bg-yellow-400 rounded-full opacity-20 animate-bounce delay-1000"></div>
                <div className="absolute top-1/3 right-20 w-6 h-6 bg-green-500 rounded-full opacity-20 animate-bounce delay-2000"></div>
                <div className="absolute bottom-1/4 left-1/4 w-10 h-10 bg-purple-500 rounded-full opacity-20 animate-bounce delay-3000"></div>
                <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-blue-500 rounded-full opacity-20 animate-bounce delay-4000"></div>

                {/* Gradient Orbs */}
                <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-green-500 to-blue-500 rounded-full opacity-10 blur-xl"></div>
                <div className="absolute bottom-20 left-10 w-40 h-40 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-10 blur-xl"></div>
            </div>
        </div>
    )
}

export default NotFoundPage
