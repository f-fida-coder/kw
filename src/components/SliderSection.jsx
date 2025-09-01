import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

const SliderSection = () => {
  const bigWins = [
    { id: 1, player: "Player1", game: "Crash", amount: "$15,420.50", multiplier: "142x" },
    { id: 2, player: "Player2", game: "Blackjack", amount: "$8,750.25", multiplier: "87x" },
    { id: 3, player: "Player3", game: "Roulette", amount: "$22,100.75", multiplier: "221x" },
    { id: 4, player: "Player4", game: "Slots", amount: "$5,680.00", multiplier: "56x" },
    { id: 5, player: "Player5", game: "Baccarat", amount: "$12,340.80", multiplier: "123x" },
  ]

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Recent Big Wins</h2>
        <div className="flex space-x-2">
          <button className="px-3 py-1 bg-green-500 text-white text-sm rounded">All</button>
          <button className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded hover:bg-gray-600">
            BC Originals
          </button>
          <button className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded hover:bg-gray-600">Slots</button>
        </div>
      </div>

      <Slider {...settings}>
        {bigWins.map((win) => (
          <div key={win.id} className="px-2">
            <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-green-500 transition-colors">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{win.player[0]}</span>
                </div>
                <div>
                  <p className="text-white font-medium">{win.player}</p>
                  <p className="text-gray-400 text-sm">{win.game}</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-green-500 text-xl font-bold">{win.amount}</p>
                <p className="text-gray-400 text-sm">{win.multiplier}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  )
}

export default SliderSection
