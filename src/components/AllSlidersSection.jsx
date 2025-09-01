"use client"

import Slider from "react-slick"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { img1, img10, img11, img12, img15, img2, img23, img3, img30, img31, img4, img5, img6, img7, img8 } from "../assets"
import HotGames from "./HotGames"

const CustomPrevArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute right-9 -top-[14%] transform -translate-y-1/2 z-10 bg-[#3D4445] hover:bg-gray-700 text-white p-2 rounded-md transition-colors"
        style={{ marginLeft: "-20px" }}
    >
        <ChevronLeft className="w-5 h-5" />
    </button>
)

const CustomNextArrow = ({ onClick }) => (
    <button
        onClick={onClick}
        className="absolute right-4 -top-[14%] transform -translate-y-1/2 z-10 bg-[#3D4445] hover:bg-gray-700 text-white p-2 rounded-md transition-colors"
        style={{ marginRight: "-20px" }}
    >
        <ChevronRight className="w-5 h-5" />
    </button>
)

const AllSlidersSection = () => {
    const sliderSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 10,
        slidesToScroll: 1,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        responsive: [
            {
                breakpoint: 1536,
                settings: { slidesToShow: 7 },
            },
            {
                breakpoint: 1280,
                settings: { slidesToShow: 6 },
            },
            {
                breakpoint: 1024,
                settings: { slidesToShow: 5 },
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 4 },
            },
            {
                breakpoint: 640,
                settings: { slidesToShow: 3 },
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: 2 },
            },
        ],
    }
    const loterysliderSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        responsive: [
            {
                breakpoint: 1536,
                settings: { slidesToShow: 4 },
            },
            {
                breakpoint: 1280,
                settings: { slidesToShow: 4 },
            },
            {
                breakpoint: 1024,
                settings: { slidesToShow: 3 },
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 2 },
            },
            {
                breakpoint: 640,
                settings: { slidesToShow: 2 },
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: 1 },
            },
        ],
    }

    // Hot Games Data
    const hotGames = [
        { id: 1, name: "SWEET BONANZA", provider: "Pragmatic Play", bgColor: "from-pink-500 to-purple-600", icon: img1 },
        { id: 2, name: "GATES OF OLYMPUS", provider: "Pragmatic Play", bgColor: "from-blue-500 to-purple-600", icon: img10 },
        { id: 3, name: "SUGAR RUSH", provider: "Pragmatic Play", bgColor: "from-green-500 to-blue-600", icon: img12 },
        {
            id: 4,
            name: "STARLIGHT PRINCESS",
            provider: "Pragmatic Play",
            bgColor: "from-purple-500 to-pink-600",
            icon: img30,
        },
        { id: 5, name: "BOOK OF DEAD", provider: "Play'n GO", bgColor: "from-yellow-600 to-orange-600", icon: img30 },
        { id: 6, name: "REACTOONZ", provider: "Play'n GO", bgColor: "from-green-400 to-teal-600", icon: img15 },
        { id: 7, name: "FIRE JOKER", provider: "Play'n GO", bgColor: "from-red-500 to-orange-600", icon: img11 },
        { id: 8, name: "MOON PRINCESS", provider: "Play'n GO", bgColor: "from-purple-400 to-pink-500", icon: img30 },
    ]

    // Slots Data
    const slotsGames = [
        { id: 1, name: "STARBURST", provider: "NetEnt", bgColor: "from-purple-600 to-blue-600", icon: img1 },
        { id: 2, name: "GONZO'S QUEST", provider: "NetEnt", bgColor: "from-green-600 to-teal-600", icon: img23 },
        { id: 3, name: "DEAD OR ALIVE 2", provider: "NetEnt", bgColor: "from-orange-600 to-red-600", icon: img31 },
        { id: 4, name: "JAMMIN' JARS", provider: "Push Gaming", bgColor: "from-purple-500 to-pink-600", icon: img4 },
        { id: 5, name: "RAZOR SHARK", provider: "Push Gaming", bgColor: "from-blue-600 to-cyan-600", icon: img5 },
        { id: 6, name: "WILD WEST GOLD", provider: "Pragmatic Play", bgColor: "from-yellow-600 to-orange-600", icon: img6 },
        { id: 7, name: "WOLF GOLD", provider: "Pragmatic Play", bgColor: "from-orange-500 to-red-600", icon: img7 },
        { id: 8, name: "GREAT RHINO", provider: "Pragmatic Play", bgColor: "from-green-600 to-yellow-600", icon: img8 },
    ]

    // Live Casino Data
    const liveCasinoGames = [
        { id: 1, name: "LIVE BLACKJACK", dealer: "Emma", bgColor: "from-red-600 to-pink-600", icon: "🃏" },
        { id: 2, name: "LIVE ROULETTE", dealer: "Sofia", bgColor: "from-green-600 to-emerald-600", icon: "🎰" },
        { id: 3, name: "LIVE BACCARAT", dealer: "Maria", bgColor: "from-blue-600 to-indigo-600", icon: "🎴" },
        { id: 4, name: "LIVE POKER", dealer: "Anna", bgColor: "from-purple-600 to-violet-600", icon: "♠️" },
        { id: 5, name: "DRAGON TIGER", dealer: "Lisa", bgColor: "from-orange-600 to-red-600", icon: "🐉" },
        { id: 6, name: "SIC BO", dealer: "Kate", bgColor: "from-teal-600 to-cyan-600", icon: "🎲" },
        { id: 7, name: "LIGHTNING ROULETTE", dealer: "Alex", bgColor: "from-yellow-600 to-orange-600", icon: "⚡" },
        { id: 8, name: "CRAZY TIME", dealer: "Mike", bgColor: "from-pink-600 to-purple-600", icon: "🎪" },
    ]

    const GameCard = ({ game, showDealer = false }) => (
        <div bis_skin_checked={1} className="px-2" key={game.id}>
            <div className="relative flex h-full w-full flex-col items-center overflow-hidden rounded-lg group" bis_skin_checked={1}>
                <img className="w-full" src={game?.icon} />
                <div className="absolute flex h-5 items-center rounded-md right-1 bottom-1 bg-black_alpha20 px-1.5" bis_skin_checked={1}>
                    <img className="mr-1 w-3" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAV1BMVEUAAAD///+vv7+zvsKzvcD///+yv8Czv7////////////////+0vsH///+0v8L///+0v8L///////////+zvsGzvcKyvcK0vb+zv8Ozv7////+zvsH///9BsiEjAAAAG3RSTlMAvxC/gHBgIK8gEO/n35+Pj4BgUM+vcHBAQDB6axrrAAAAhUlEQVQoz4XOWRKEIAxF0ciMs23PZP/r7C5RIcTS83lfUQSuvceHHC3Log+LXhSDDCtJuwm7JxnaNNzJDyGT/2LzwZ68YEfxsz5pMECoraut0KV9AWONUkbAgdr7g6hdh3+Nu5GuG9x1OvUKCVevfcDCELtH5hs/4EO8YObDDIupKkxw4geB5Rgg/yXcwgAAAABJRU5ErkJggg==" />
                    <span className="text-xs font-semibold text-[white]">3463</span>
                </div>
            </div>
        </div>
    )

    return (
        <div className="space-y-2">
            {/* Hot Games Slider */}
            <section className="px-6 py-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold text-white flex items-center">

                        Bestplan Exclusive
                    </h2>
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="relative">
                    <Slider {...sliderSettings}>
                        {hotGames.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </Slider>
                </div>
            </section>

            {/* Slots Slider */}
            <section className="px-6 py-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold text-white flex items-center">
                        Slots
                    </h2>
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="relative">
                    <Slider {...sliderSettings}>
                        {slotsGames.map((game) => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </Slider>
                </div>
            </section>
            <section className="px-6 py-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold text-white flex items-center">
                        Upcoming Lottery Draw
                    </h2>
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="relative">
                    <Slider {...loterysliderSettings}>
                        {slotsGames.map((game) => (
                            <div className="px-1">
                                <section className="lotterySectionItemStyleWrap relative flex flex-col justify-between to w-full rounded-xl p-3 text-primary overflow-hidden cursor-pointer" id={49026}>
                                    <div className="upcoming-draw-item-logo-box w-20 h-20 absolute top-0 right-0 flex items-center justify-center rounded-[50%] translate-x-1/4 -translate-y-1/4 bg-layer2" bis_skin_checked={1}>
                                        <section className="relative w-[64px] min-h-[64px] h-[64px] overflow-hidden">
                                            <img className="w-[64px] absolute" alt="" src="https://bcgame.top/modules/lottery2/assets/countries-28438775.png" style={{ top: '-1280px' }} />
                                        </section>
                                    </div>
                                    <div className="bet-address h-10 text-primary text-sm font-semibold w-8/12 line-clamp-2 text-ellipsis text-white" bis_skin_checked={1}>FAST KENO 20/80</div>
                                    <div className="text-primary text-lg italic font-extrabold mt-1 text-white" bis_skin_checked={1}>$3,000.00</div>
                                    <div className="h-px bg-[rgba(153,164,176,0.2)] m-0 my-2" bis_skin_checked={1} />
                                    <div className="text-secondary text-xs font-semibold text-white" bis_skin_checked={1}>Next Draw Starts in</div>
                                    <div className="bet-next-draw-date mt-2 mb-3 flex justify-between" bis_skin_checked={1}>
                                        <span className="w-[calc(33.3%-8px)] h-6 inline-flex items-center text-white justify-center rounded text-sm font-semibold bg-black_alpha10">00h</span>
                                        <label className="w-3 flex items-center justify-center text-white">:</label>
                                        <span className="bet-date w-[calc(33.3%-8px)] h-6 inline-flex text-white items-center justify-center rounded text-sm font-semibold bg-black_alpha10 ">00m</span>
                                        <label className="w-3 flex items-center justify-center text-white">:</label>
                                        <span className="w-[calc(33.3%-8px)] h-6 inline-flex items-center text-white justify-center rounded text-sm font-semibold bg-black_alpha10">25s</span>
                                    </div>
                                    <button className="button button-brand button-m bet-btn text-white rounded-lg text-whit w-full h-9" type="button">Bet Now</button>
                                </section>
                            </div>

                        ))}
                    </Slider>
                </div>
            </section>

            {/* Live Casino Slider */}
            <section className="px-6 py-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold text-white flex items-center">
                        Live Casino
                    </h2>
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="relative">
                    <Slider {...sliderSettings}>
                        {slotsGames.map((game) => (
                            <GameCard key={game.id} game={game} showDealer={true} />
                        ))}
                    </Slider>
                </div>
            </section>
            <section className="px-6 py-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold text-white flex items-center">
                        All Bingo Games
                    </h2>
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="relative">
                    <Slider {...sliderSettings}>
                        {hotGames.map((game) => (
                            <GameCard key={game.id} game={game} showDealer={true} />
                        ))}
                    </Slider>
                </div>
            </section>
            <HotGames />
            <section className="px-6 py-2">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-base font-bold text-white flex items-center">
                        Hot Games
                    </h2>
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
                <div className="relative">
                    <Slider {...sliderSettings}>
                        {hotGames.map((game) => (
                            <GameCard key={game.id} game={game} showDealer={true} />
                        ))}
                    </Slider>
                </div>
            </section>
            {/* <section className="px-6 py-2">
                <div
                    className="relative h-24 rounded-xl  lg:px-8 dark_list"
                    bis_skin_checked="{1}"
                >
                    <div
                        className="absolute left-0 size-full overflow-hidden blur pointer-events-none"
                        bis_skin_checked="{1}"
                    >
                        <img
                            className="absolute -top-3 left-4 scale-[2]"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute left-24 top-14 scale-150"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute -top-2 left-40 scale-[2]"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute -top-3 left-72 scale-[3]"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute left-80 top-15 scale-150"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute right-4 -bottom-3 scale-[2]"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute bottom-14 right-24 scale-150"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute -bottom-2 right-40 scale-[2]"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute -bottom-3 right-72 scale-[3]"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                        <img
                            className="absolute bottom-15 right-80 scale-150"
                            src="/assets/dot-C8z5Aoh_.png"
                        />
                    </div>
                    <div
                        className="relative z-10 flex h-full flex-col items-center justify-center lg:!flex-row-reverse"
                        bis_skin_checked="{1}"
                    >
                        <div className="hidden center lg:!flex" bis_skin_checked="{1}">
                            <img
                                className="w-6 -ml-1"
                                src="/coin/BTC.black.png"
                            />
                            <img className="w-6 -ml-1" src="/coin/ETH.black.png" />
                            <img
                                className="w-6 -ml-1"
                                src="/coin/BNB.black.png"
                            />
                            <img className="w-6 -ml-1" src="/coin/XRP.black.png" />
                            <img
                                className="w-6 -ml-1"
                                src="/coin/USDT.black.png"
                            />
                            <img className="w-6 -ml-1" src="/coin/USDC.black.png" />
                            <img
                                className="w-6 -ml-1"
                                src="/coin/SOL.black.png"
                            />
                            <img className="w-6 -ml-1" src="/coin/ADA.black.png" />
                            <img
                                className="w-6 -ml-1"
                                src="/coin/DOGE.black.png"
                            />
                            <img className="w-6 -ml-1" src="/coin/POL.black.png" />
                            <img
                                className="w-6 -ml-1"
                                src="/coin/TRX.black.png"
                            />
                        </div><div className="center mx-auto gap-6" bis_skin_checked="{1}">
                            <img
                                className="w-14"
                                src="/assets/apple_pay-DhGEreIw.png"
                            />
                            <img className="w-7" src="/assets/mastercard-CVVg_XRh.png" />
                            <img
                                className="w-11"
                                src="/assets/visa-CHvdFeKw.png"
                            />
                            <img className="w-12" src="/assets/google_pay-FVJ2d1pF.png" />
                            <img
                                className="w-15"
                                src="/assets/pic_pay-fE-XPIEr.png"
                            />
                        </div>
                        <div
                            className="mt-4 center gap-11 lg:!mt-0"
                            bis_skin_checked="{1}"
                        >
                            <div
                                className="text-lg font-extrabold sm:text-2xl"
                                bis_skin_checked="{1}"
                            >
                                <span className="text-brand">300%</span>
                                Deposit Bonus
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}


        </div>
    )
}

export default AllSlidersSection
