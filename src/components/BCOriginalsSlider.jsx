"use client"

import Slider from "react-slick"
import { ChevronLeft, ChevronRight } from "lucide-react"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import { img10, img12, img15, img19, img21, img22, img31, img4 } from "../assets"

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

const BCOriginalsSlider = () => {
    const games = [
        {
            id: 1,
            name: "CRASH",
            multiplier: "999x",
            players: 4025,
            bgColor: "from-purple-600 to-purple-800",
            icon: img10,
        },
        {
            id: 2,
            name: "CRASH TRENBALL",
            multiplier: "",
            players: 0,
            bgColor: "from-orange-500 to-red-600",
            icon: img15,
        },
        {
            id: 3,
            name: "LIMBO",
            multiplier: "500x",
            players: 448,
            bgColor: "from-green-500 to-teal-600",
            icon: img12,
        },
        {
            id: 4,
            name: "PLINKO",
            multiplier: "21x",
            secondMultiplier: "600x",
            players: 219,
            bgColor: "from-blue-500 to-blue-700",
            icon: img10,
        },
        {
            id: 5,
            name: "TOWER LEGEND",
            multiplier: "",
            players: 292,
            bgColor: "from-orange-600 to-yellow-600",
            icon: img22,
        },
        {
            id: 6,
            name: "FAST CRASH",
            multiplier: "",
            players: 198,
            bgColor: "from-purple-500 to-pink-600",
            icon: img4,
        },
        {
            id: 7,
            name: "TWIST",
            multiplier: "",
            players: 356,
            bgColor: "from-purple-600 to-indigo-700",
            icon: img10,
        },
        {
            id: 8,
            name: "MINE",
            multiplier: "",
            players: 0,
            bgColor: "from-purple-700 to-purple-900",
            icon: img31,
        },
    ]

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        responsive: [
            {
                breakpoint: 1536,
                settings: {
                    slidesToShow: 7,
                },
            },
            {
                breakpoint: 1280,
                settings: {
                    slidesToShow: 6,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 5,
                },
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 2,
                },
            },
        ],
    }

    return (
        <section className="px-6">
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-white">BC Originals</h2>
                <div className="flex items-center space-x-4">
                    <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
                </div>
            </div>

            <div className="relative">
                <Slider {...settings}>
                    {games.map((game) => (
                        <div bis_skin_checked={1} className="px-2" key={game.id}>
                            <div className="relative flex h-full w-full flex-col items-center overflow-hidden rounded-lg group" bis_skin_checked={1}>
                                <img className="w-full" src={game?.icon} />
                                <div className="absolute flex h-5 items-center rounded-md right-1 bottom-1 bg-black_alpha20 px-1.5" bis_skin_checked={1}>
                                    <img className="mr-1 w-3" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAV1BMVEUAAAD///+vv7+zvsKzvcD///+yv8Czv7////////////////+0vsH///+0v8L///+0v8L///////////+zvsGzvcKyvcK0vb+zv8Ozv7////+zvsH///9BsiEjAAAAG3RSTlMAvxC/gHBgIK8gEO/n35+Pj4BgUM+vcHBAQDB6axrrAAAAhUlEQVQoz4XOWRKEIAxF0ciMs23PZP/r7C5RIcTS83lfUQSuvceHHC3Log+LXhSDDCtJuwm7JxnaNNzJDyGT/2LzwZ68YEfxsz5pMECoraut0KV9AWONUkbAgdr7g6hdh3+Nu5GuG9x1OvUKCVevfcDCELtH5hs/4EO8YObDDIupKkxw4geB5Rgg/yXcwgAAAABJRU5ErkJggg==" />
                                    <span className="text-xs font-semibold text-[white]">3463</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    )
}

export default BCOriginalsSlider
