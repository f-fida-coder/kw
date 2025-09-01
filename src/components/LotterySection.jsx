import { Clock, Ticket } from "lucide-react"

const LotterySection = () => {
  const lotteries = [
    {
      id: 1,
      name: "Greece KINO",
      flag: "🇬🇷",
      nextDraw: "2:30:45",
      jackpot: "$25,000.00",
      ticketPrice: "$1.00",
    },
    {
      id: 2,
      name: "Italy Lotto",
      flag: "🇮🇹",
      nextDraw: "1:15:30",
      jackpot: "$50,000.00",
      ticketPrice: "$2.00",
    },
    {
      id: 3,
      name: "FAST KENO ZONE",
      flag: "🇫🇷",
      nextDraw: "0:45:20",
      jackpot: "$15,000.00",
      ticketPrice: "$0.50",
    },
    {
      id: 4,
      name: "Slovakia KENO",
      flag: "🇸🇰",
      nextDraw: "3:20:10",
      jackpot: "$30,000.00",
      ticketPrice: "$1.50",
    },
    {
      id: 5,
      name: "Russia KENO",
      flag: "🇷🇺",
      nextDraw: "2:05:35",
      jackpot: "$40,000.00",
      ticketPrice: "$2.50",
    },
  ]

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-bold text-white flex items-center">
          {/* <Ticket className="w-6 h-6 mr-2 text-purple-500" /> */}
          Lottery
        </h2>
        <button className="text-green-500 hover:text-green-400 text-sm">All →</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {lotteries.map((lottery) => (
          <div
            key={lottery.id}
            className="bg-secondary rounded-lg p-4 border border-gray-700 hover:border-purple-500 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{lottery.flag}</span>
              <div className="flex items-center text-orange-500 text-sm">
                <Clock className="w-4 h-4 mr-1" />
                <span>{lottery.nextDraw}</span>
              </div>
            </div>

            <h3 className="text-white font-medium mb-2 text-sm">{lottery.name}</h3>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Jackpot:</span>
                <span className="text-green-500 font-bold">{lottery.jackpot}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Ticket:</span>
                <span className="text-white">{lottery.ticketPrice}</span>
              </div>
            </div>

            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg text-sm font-medium mt-3 transition-colors">
              Bet Now
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default LotterySection
