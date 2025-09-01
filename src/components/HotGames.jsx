import { useState } from "react"
import { BadgeDollarSign, TrendingUp, Users, Heart, Gift, Gamepad2, Fish, Ghost, Shield, Flag, IndianRupee, RotateCcw } from "lucide-react"

const tabs = ["Latest Bet", "High Roller", "Wager Contest"]

const tableData = {
  "Latest Bet": [
    {
      game: { name: "The Dog House", icon: <Gift className="w-5 h-5 text-blue-400" /> },
      player: "Rveeqfutvvcc",
      bet: "0.59257",
      betIcon: <RotateCcw className="w-4 h-4 text-purple-400" />,
      multiplier: "0.00x",
      profit: "-0.59257",
      profitIcon: <RotateCcw className="w-4 h-4 text-purple-400" />,
    },
    {
      game: { name: "Plinko", icon: <Heart className="w-5 h-5 text-pink-500" /> },
      player: "ba7rrj",
      bet: "5",
      betIcon: <BadgeDollarSign className="w-4 h-4 text-green-400" />,
      multiplier: "0.34x",
      profit: "-3.3",
      profitIcon: <BadgeDollarSign className="w-4 h-4 text-green-400" />,
    },
    {
      game: { name: "Christmas Big Bass Bo...", icon: <Fish className="w-5 h-5 text-cyan-400" /> },
      player: "Happyaddin",
      bet: "0.00038",
      betIcon: <Gift className="w-4 h-4 text-blue-400" />,
      multiplier: "0.00x",
      profit: "-0.00038",
      profitIcon: <Gift className="w-4 h-4 text-blue-400" />,
    },
    {
      game: { name: "Shadow Treasure", icon: <Ghost className="w-5 h-5 text-purple-300" /> },
      player: "Hidden",
      bet: "0.004",
      betIcon: <Shield className="w-4 h-4 text-blue-300" />,
      multiplier: "0.00x",
      profit: "-0.004",
      profitIcon: <Shield className="w-4 h-4 text-blue-300" />,
    },
    {
      game: { name: "Jurassic Kingdom", icon: <Flag className="w-5 h-5 text-gray-400" /> },
      player: "Hidden",
      bet: "0.76379",
      betIcon: <Flag className="w-4 h-4 text-gray-400" />,
      multiplier: "0.00x",
      profit: "-0.76379",
      profitIcon: <Flag className="w-4 h-4 text-gray-400" />,
    },
    {
      game: { name: "1942 Sky Warrior", icon: <Gamepad2 className="w-5 h-5 text-green-400" /> },
      player: "Sosbnedqmuac",
      bet: "₹10.00",
      betIcon: <IndianRupee className="w-4 h-4 text-orange-400" />,
      multiplier: "0.00x",
      profit: "-₹10.00",
      profitIcon: <IndianRupee className="w-4 h-4 text-orange-400" />,
    },
    {
      game: { name: "Fortune Dragon", icon: <Gift className="w-5 h-5 text-green-400" /> },
      player: "Gyqcqfntvvcc",
      bet: "0.1165",
      betIcon: <RotateCcw className="w-4 h-4 text-green-400" />,
      multiplier: "0.00x",
      profit: "-0.1165",
      profitIcon: <RotateCcw className="w-4 h-4 text-green-400" />,
    },
    {
      game: { name: "Mega Jocker", icon: <Gift className="w-5 h-5 text-green-400" /> },
      player: "lxtkkfxwivcc",
      bet: "0.23061",
      betIcon: <RotateCcw className="w-4 h-4 text-green-400" />,
      multiplier: "0.00x",
      profit: "-0.23061",
      profitIcon: <RotateCcw className="w-4 h-4 text-green-400" />,
    },
  ],
  "High Roller": [
    {
      game: { name: "Roulette", icon: <Gift className="w-5 h-5 text-blue-400" /> },
      player: "HighRoller1",
      bet: "10.000",
      betIcon: <RotateCcw className="w-4 h-4 text-purple-400" />,
      multiplier: "2.00x",
      profit: "+10.000",
      profitIcon: <RotateCcw className="w-4 h-4 text-purple-400" />,
    },
    {
      game: { name: "Plinko", icon: <Heart className="w-5 h-5 text-pink-500" /> },
      player: "HighRoller2",
      bet: "8.500",
      betIcon: <BadgeDollarSign className="w-4 h-4 text-green-400" />,
      multiplier: "1.50x",
      profit: "+4.250",
      profitIcon: <BadgeDollarSign className="w-4 h-4 text-green-400" />,
    },
    {
      game: { name: "Crash", icon: <TrendingUp className="w-5 h-5 text-green-400" /> },
      player: "HighRoller3",
      bet: "7.000",
      betIcon: <TrendingUp className="w-4 h-4 text-green-400" />,
      multiplier: "3.00x",
      profit: "+14.000",
      profitIcon: <TrendingUp className="w-4 h-4 text-green-400" />,
    },
  ],
  "Wager Contest": [
    {
      game: { name: "Contest Game 1", icon: <Gift className="w-5 h-5 text-yellow-400" /> },
      player: "Contestant1",
      bet: "1.000",
      betIcon: <Gift className="w-4 h-4 text-yellow-400" />,
      multiplier: "1.00x",
      profit: "+1.000",
      profitIcon: <Gift className="w-4 h-4 text-yellow-400" />,
    },
    {
      game: { name: "Contest Game 2", icon: <Gift className="w-5 h-5 text-yellow-400" /> },
      player: "Contestant2",
      bet: "2.000",
      betIcon: <Gift className="w-4 h-4 text-yellow-400" />,
      multiplier: "2.00x",
      profit: "+2.000",
      profitIcon: <Gift className="w-4 h-4 text-yellow-400" />,
    },
  ],
}

const HotGames = () => {
  const [activeTab, setActiveTab] = useState(tabs[0])

  return (
    <section className="px-6 py-2">
      <div className="flex items-center justify-between pt-6 pb-2">
        <h2 className="text-base font-bold text-white">Latest round & Race</h2>
        <div className="flex gap-2 bg-[#23272b] rounded-lg p-1">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1 rounded-md text-sm font-semibold transition-colors
                ${activeTab === tab
                  ? "bg-[#363a3e] text-white"
                  : "text-gray-400 hover:text-white"}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-[#23272b] rounded-lg border border-[#23272b] overflow-x-auto">
        <div className="px-4 pt-4 pb-2 min-w-full">
          <div className="grid grid-cols-5 gap-4 text-gray-400 text-xs font-semibold min-w-[700px]">
            <span className="text-left">Game</span>
            <span className="text-left">Player</span>
            <span className="text-left">Bet Amount</span>
            <span className="text-left">Multiplier</span>
            <span className="text-left">Profit</span>
          </div>
        </div>
        <div>
          {tableData[activeTab].map((row, idx) => (
            <div key={idx} className="grid grid-cols-5 gap-4 items-center px-4 py-2 min-w-[700px] hover:bg-[#23272b]/80 transition-colors">
              <div className="flex items-center gap-2">
                {row.game.icon}
                <span className="text-white text-sm font-medium truncate">{row.game.name}</span>
              </div>
              <span className="text-white text-sm font-medium truncate">{row.player}</span>
              <div className="flex items-center gap-1">
                <span className="text-white text-sm">{row.bet}</span>
                {row.betIcon}
              </div>
              <span className="text-white text-sm">{row.multiplier}</span>
              <div className="flex items-center gap-1">
                <span className={`text-sm font-medium ${row.profit.startsWith('+') ? "text-green-500" : "text-gray-400"}`}>{row.profit}</span>
                {row.profitIcon}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HotGames
