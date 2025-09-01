import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import HomePage from "./pages/HomePage"
import "./fonts/stylesheet.css"
import CasinoPage from "./pages/casino"
import NotFoundPage from "./pages/NotFoundPage"
import SportsPage from "./pages/sports"

// Placeholder components for other routes


const LotteryPage = () => (
  <div className="p-4 md:p-6">
    <h1 className="text-white text-xl md:text-2xl">Lottery Page</h1>
  </div>
)

// Generic page component for sub-routes
const GenericPage = ({ title }) => (
  <div className="p-4 md:p-6">
    <h1 className="text-white text-xl md:text-2xl">{title}</h1>
    <p className="text-gray-400 mt-4">This page is under development.</p>
  </div>
)

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />

          {/* Casino Routes */}
          <Route path="casino" element={<CasinoPage />} />
          <Route path="casino/slots" element={<GenericPage title="Slots" />} />
          <Route path="casino/live" element={<GenericPage title="Live Casino" />} />
          <Route path="casino/blackjack" element={<GenericPage title="Blackjack" />} />
          <Route path="casino/roulette" element={<GenericPage title="Roulette" />} />
          <Route path="casino/baccarat" element={<GenericPage title="Baccarat" />} />
          <Route path="casino/originals" element={<GenericPage title="Bestplan Originals" />} />
          <Route path="casino/crash" element={<GenericPage title="Crash" />} />
          <Route path="casino/dice" element={<GenericPage title="Dice" />} />
          <Route path="casino/plinko" element={<GenericPage title="Plinko" />} />
          <Route path="casino/limbo" element={<GenericPage title="Limbo" />} />
          <Route path="casino/keno" element={<GenericPage title="Keno" />} />

          {/* Sports Routes */}
          <Route path="sports" element={<SportsPage />} />
          <Route path="sports/football" element={<GenericPage title="Football Betting" />} />
          <Route path="sports/basketball" element={<GenericPage title="Basketball Betting" />} />
          <Route path="sports/tennis" element={<GenericPage title="Tennis Betting" />} />
          <Route path="sports/cricket" element={<GenericPage title="Cricket Betting" />} />
          <Route path="sports/baseball" element={<GenericPage title="Baseball Betting" />} />
          <Route path="sports/esports" element={<GenericPage title="Esports Betting" />} />
          <Route path="sports/live" element={<GenericPage title="Live Sports Betting" />} />
          <Route path="sports/virtual" element={<GenericPage title="Virtual Sports" />} />

          {/* Lottery Routes */}
          <Route path="lottery" element={<LotteryPage />} />
          <Route path="lottery/greece-kino" element={<GenericPage title="Greece KINO" />} />
          <Route path="lottery/italy-lotto" element={<GenericPage title="Italy Lotto" />} />
          <Route path="lottery/fast-keno" element={<GenericPage title="Fast Keno" />} />
          <Route path="lottery/slovakia-keno" element={<GenericPage title="Slovakia KENO" />} />
          <Route path="lottery/russia-keno" element={<GenericPage title="Russia KENO" />} />

          {/* Trading Routes */}
          <Route path="trading" element={<GenericPage title="Crypto Trading" />} />
          <Route path="trading/spot" element={<GenericPage title="Spot Trading" />} />
          <Route path="trading/futures" element={<GenericPage title="Futures Trading" />} />
          <Route path="trading/options" element={<GenericPage title="Options Trading" />} />
          <Route path="trading/portfolio" element={<GenericPage title="Portfolio" />} />
          <Route path="trading/analysis" element={<GenericPage title="Market Analysis" />} />

          {/* Promotions Routes */}
          <Route path="promotions" element={<GenericPage title="Promotions" />} />
          <Route path="promotions/welcome" element={<GenericPage title="Welcome Bonus" />} />
          <Route path="promotions/daily" element={<GenericPage title="Daily Bonuses" />} />
          <Route path="promotions/cashback" element={<GenericPage title="Cashback" />} />
          <Route path="promotions/tournaments" element={<GenericPage title="Tournaments" />} />
          <Route path="promotions/referral" element={<GenericPage title="Referral Program" />} />

          {/* Other Routes */}
          <Route path="vip" element={<GenericPage title="VIP Club" />} />
          <Route path="bonus" element={<GenericPage title="Bonus" />} />
          <Route path="affiliate" element={<GenericPage title="Affiliate" />} />
          <Route path="forum" element={<GenericPage title="Forum" />} />
          <Route path="provably-fair" element={<GenericPage title="Provably Fair" />} />
          <Route path="responsible-gambling" element={<GenericPage title="Responsible Gambling" />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
