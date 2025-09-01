import { Trophy, Clock } from "lucide-react"

const SportsSection = () => {
  const sportsData = [
    { sport: "Football", matches: 45, live: 12 },
    { sport: "Basketball", matches: 28, live: 8 },
    { sport: "Tennis", matches: 35, live: 15 },
    { sport: "Cricket", matches: 18, live: 5 },
  ]

  return (
    <section className="p-6">
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-bold text-white flex items-center">
            {/* <Trophy className="w-6 h-6 mr-2 text-blue-500" /> */}
            Sports Betting
          </h2>
          <button className="text-blue-500 hover:text-blue-400 text-sm">View All</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sportsData.map((sport, index) => (
            <div key={index} className="bg-secondary rounded-lg p-4 hover:bg-gray-600 transition-colors cursor-pointer">
              <h3 className="text-white font-medium mb-2">{sport.sport}</h3>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-400">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{sport.matches} matches</span>
                </div>
                <div className="flex items-center text-green-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                  <span>{sport.live} live</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SportsSection
