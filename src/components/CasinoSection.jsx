import { Gamepad2, TrendingUp, Trophy, Ticket } from "lucide-react"

const CasinoSection = () => {
  return (
    <section className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Casino Card */}
        <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <Gamepad2 className="w-8 h-8 text-white" />
            <span className="text-green-200 text-sm">CASINO</span>
          </div>
          <h3 className="text-white text-xl font-bold mb-2">Casino Games</h3>
          <p className="text-green-200 text-sm mb-4">Dive into our in-house games, live casino and slots</p>
          <button className="w-full bg-white text-green-700 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Play Now
          </button>
        </div>

        {/* Sports Card */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <Trophy className="w-8 h-8 text-white" />
            <span className="text-blue-200 text-sm">SPORTS</span>
          </div>
          <h3 className="text-white text-xl font-bold mb-2">Sports Betting</h3>
          <p className="text-blue-200 text-sm mb-4">Bet on Football, Cricket, Tennis & more in Sportsbook</p>
          <button className="w-full bg-white text-blue-700 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Bet Now
          </button>
        </div>

        {/* Lottery Card */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <Ticket className="w-8 h-8 text-white" />
            <span className="text-purple-200 text-sm">LOTTERY</span>
          </div>
          <h3 className="text-white text-xl font-bold mb-2">Lottery</h3>
          <p className="text-purple-200 text-sm mb-4">Try your luck with our lottery games and win big</p>
          <button className="w-full bg-white text-purple-700 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Play Now
          </button>
        </div>

        {/* Racing Card */}
        <div className="bg-gradient-to-br from-orange-600 to-orange-800 rounded-xl p-6 hover:scale-105 transition-transform cursor-pointer">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-white" />
            <span className="text-orange-200 text-sm">RACING</span>
          </div>
          <h3 className="text-white text-xl font-bold mb-2">Racing</h3>
          <p className="text-orange-200 text-sm mb-4">Experience the thrill of horse racing betting</p>
          <button className="w-full bg-white text-orange-700 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Bet Now
          </button>
        </div>
      </div>
    </section>
  )
}

export default CasinoSection
