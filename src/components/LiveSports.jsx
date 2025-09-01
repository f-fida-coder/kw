import { Clock } from "lucide-react"

const LiveSports = () => {
  const liveMatches = [
    {
      id: 1,
      team1: "Arsenal",
      team2: "Chelsea",
      score: "1-1",
      time: "45'",
      odds: { home: 2.1, draw: 3.2, away: 2.8 },
    },
    {
      id: 2,
      team1: "Barcelona",
      team2: "Real Madrid",
      score: "0-0",
      time: "23'",
      odds: { home: 1.9, draw: 3.5, away: 3.1 },
    },
    {
      id: 3,
      team1: "Liverpool",
      team2: "Man City",
      score: "2-1",
      time: "67'",
      odds: { home: 2.5, draw: 3.0, away: 2.2 },
    },
  ]

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
          Live Sports
        </h2>
        <button className="text-green-500 hover:text-green-400 text-sm">All →</button>
      </div>

      <div className="space-y-4">
        {liveMatches.map((match) => (
          <div
            key={match.id}
            className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-green-500 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-4">
                    <span className="text-white font-medium">{match.team1}</span>
                    <span className="text-gray-400">vs</span>
                    <span className="text-white font-medium">{match.team2}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-green-500" />
                    <span className="text-green-500 text-sm">{match.time}</span>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-bold text-white">{match.score}</span>
                </div>
              </div>

              <div className="flex space-x-2 ml-6">
                <button className="bg-gray-700 hover:bg-green-600 text-white px-3 py-2 rounded text-sm transition-colors">
                  {match.odds.home}
                </button>
                <button className="bg-gray-700 hover:bg-green-600 text-white px-3 py-2 rounded text-sm transition-colors">
                  {match.odds.draw}
                </button>
                <button className="bg-gray-700 hover:bg-green-600 text-white px-3 py-2 rounded text-sm transition-colors">
                  {match.odds.away}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default LiveSports
