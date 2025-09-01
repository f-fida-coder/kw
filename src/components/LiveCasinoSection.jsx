import { Users, Eye } from "lucide-react"

const LiveCasinoSection = () => {
  const liveTables = [
    {
      id: 1,
      game: "Live Blackjack",
      dealer: "Emma",
      players: 5,
      viewers: 23,
      minBet: "$1.00",
      maxBet: "$5,000.00",
    },
    {
      id: 2,
      game: "Live Roulette",
      dealer: "Sofia",
      players: 8,
      viewers: 45,
      minBet: "$0.50",
      maxBet: "$10,000.00",
    },
    {
      id: 3,
      game: "Live Baccarat",
      dealer: "Maria",
      players: 12,
      viewers: 67,
      minBet: "$2.00",
      maxBet: "$15,000.00",
    },
    {
      id: 4,
      game: "Live Poker",
      dealer: "Anna",
      players: 6,
      viewers: 34,
      minBet: "$5.00",
      maxBet: "$20,000.00",
    },
    {
      id: 5,
      game: "Live Dragon Tiger",
      dealer: "Lisa",
      players: 9,
      viewers: 56,
      minBet: "$1.00",
      maxBet: "$8,000.00",
    },
    {
      id: 6,
      game: "Live Sic Bo",
      dealer: "Kate",
      players: 4,
      viewers: 28,
      minBet: "$0.25",
      maxBet: "$3,000.00",
    },
  ]

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
          Live Casino
        </h2>
        <button className="text-green-500 hover:text-green-400 text-sm">All →</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {liveTables.map((table) => (
          <div
            key={table.id}
            className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-red-500 transition-colors cursor-pointer group"
          >
            <div className="relative">
              <div className="w-full h-32 bg-gradient-to-br from-red-600 to-pink-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">{table.game}</span>
              </div>
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded flex items-center">
                <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                LIVE
              </div>
              <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded flex items-center">
                <Eye className="w-3 h-3 mr-1" />
                {table.viewers}
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                <button className="bg-red-500 text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  Join Table
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Dealer: {table.dealer}</span>
                <div className="flex items-center text-gray-400 text-sm">
                  <Users className="w-4 h-4 mr-1" />
                  {table.players}
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <div>
                  <span className="text-gray-400">Min: </span>
                  <span className="text-green-500">{table.minBet}</span>
                </div>
                <div>
                  <span className="text-gray-400">Max: </span>
                  <span className="text-red-500">{table.maxBet}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default LiveCasinoSection
