import HeroBanner from "../components/HeroBanner"
import SearchBar from "../components/SearchBar"
import CategoryNavigation from "../components/CategoryNavigation"
import BCOriginalsSlider from "../components/BCOriginalsSlider"
import AllSlidersSection from "../components/AllSlidersSection"
import SportsSection from "../components/SportsSection"

import LotterySection from "../components/LotterySection"
import HotGames from "../components/HotGames"
import Footer from "../components/Footer"
import RecentBigWins from "./features/RecentBigWins"
import CategoryCardsSection from "./features/CategoryCardsSection"
import LiveSports from "./features/liveSports"

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <HeroBanner />
      <RecentBigWins />
      <CategoryCardsSection />
      {/* Category Navigation */}
      {/* <CategoryNavigation /> */}

      {/* BC Originals Slider */}
      <BCOriginalsSlider />
      <LiveSports />

      {/* All Other Sliders */}
      <AllSlidersSection />

      <Footer />
    </div>
  )
}

export default HomePage
