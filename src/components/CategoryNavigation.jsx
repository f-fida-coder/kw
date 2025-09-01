import { Home, Star, Flame, Target, Video, Tv, Gamepad2, Sparkles, ShoppingCart, Settings } from "lucide-react"

const CategoryNavigation = () => {
    const categories = [
        { icon: Home, label: "Lobby", active: true },
        { icon: Star, label: "BC Originals" },
        { icon: Flame, label: "Hot Games" },
        { icon: Target, label: "Slots" },
        { icon: Video, label: "Live Casino" },
        { icon: Tv, label: "Game Shows" },
        { icon: Gamepad2, label: "Table Games" },
        { icon: Sparkles, label: "New Releases" },
        { icon: ShoppingCart, label: "Feature Buy-in" },
        { icon: Settings, label: "Provider" },
    ]

    return (
        <div className="px-6 py-2">
            <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
                {categories.map((category, index) => (
                    <button
                        key={index}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${category.active
                            ? "bg-green-500 text-white"
                            : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white"
                            }`}
                    >
                        <category.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{category.label}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default CategoryNavigation
