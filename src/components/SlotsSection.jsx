const SlotsSection = () => {
  const slots = [
    { id: 1, name: "Book of Dead", provider: "Play'n GO", rtp: "96.21%", volatility: "High" },
    { id: 2, name: "Starburst", provider: "NetEnt", rtp: "96.09%", volatility: "Low" },
    { id: 3, name: "Gonzo's Quest", provider: "NetEnt", rtp: "95.97%", volatility: "Medium" },
    { id: 4, name: "Reactoonz", provider: "Play'n GO", rtp: "96.51%", volatility: "High" },
    { id: 5, name: "Sweet Bonanza", provider: "Pragmatic Play", rtp: "96.48%", volatility: "High" },
    { id: 6, name: "Wolf Gold", provider: "Pragmatic Play", rtp: "96.01%", volatility: "Medium" },
    { id: 7, name: "Dead or Alive 2", provider: "NetEnt", rtp: "96.82%", volatility: "High" },
    { id: 8, name: "Jammin' Jars", provider: "Push Gaming", rtp: "96.83%", volatility: "High" },
  ]

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Slots</h2>
        <button className="text-green-500 hover:text-green-400 text-sm">All →</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4">
        {slots.map((slot) => (
          <div
            key={slot.id}
            className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-green-500 transition-colors cursor-pointer group"
          >
            <div className="relative">
              <div className="w-full h-32 bg-gradient-to-br from-yellow-500 to-red-500 flex items-center justify-center">
                <span className="text-white font-bold text-center text-sm px-2">{slot.name}</span>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                <button className="bg-green-500 text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Play
                </button>
              </div>
            </div>
            <div className="p-2">
              <p className="text-white text-xs font-medium truncate">{slot.name}</p>
              <p className="text-gray-400 text-xs truncate">{slot.provider}</p>
              <div className="flex justify-between text-xs mt-1">
                <span className="text-green-500">{slot.rtp}</span>
                <span className="text-gray-400">{slot.volatility}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SlotsSection
