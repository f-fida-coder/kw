const BCExclusive = () => {
  const exclusiveGames = [
    { id: 1, name: "Wukong", category: "Bestplan Exclusive", multiplier: "999x" },
    { id: 2, name: "Aqua Tycoon", category: "Bestplan Exclusive", multiplier: "500x" },
    { id: 3, name: "Bestplan Game", category: "Bestplan Exclusive", multiplier: "1000x" },
    { id: 4, name: "Blackjack", category: "Bestplan Exclusive", multiplier: "21x" },
    { id: 5, name: "Roulette", category: "Bestplan Exclusive", multiplier: "35x" },
    { id: 6, name: "Baccarat", category: "Bestplan Exclusive", multiplier: "8x" },
  ]

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Bestplan Exclusive</h2>
        <button className="text-green-500 hover:text-green-400 text-sm">All →</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {exclusiveGames.map((game) => (
          <div
            key={game.id}
            className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-green-500 transition-colors cursor-pointer group"
          >
            <div className="relative">
              <div className="w-full h-24 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold">{game.name}</span>
              </div>
              <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs px-1 py-0.5 rounded font-bold">
                {game.multiplier}
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                <button className="bg-green-500 text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Play
                </button>
              </div>
            </div>
            <div className="p-2">
              <p className="text-white text-sm font-medium truncate">{game.name}</p>
              <p className="text-gray-400 text-xs">{game.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BCExclusive
