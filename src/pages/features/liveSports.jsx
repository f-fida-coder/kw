import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'
import Slider from 'react-slick'
import LiveSportsCard from '../../components/cards/liveSportsCard'

const LiveSports = () => {
    const CustomPrevArrow = ({ onClick }) => (
        <button
            onClick={onClick}
            className="absolute right-9 -top-[15%] transform -translate-y-1/2 z-10 bg-[#3D4445] hover:bg-gray-700 text-white p-2 rounded-md transition-colors"
            style={{ marginLeft: "-20px" }}
        >
            <ChevronLeft className="w-5 h-5" />
        </button>
    )

    const CustomNextArrow = ({ onClick }) => (
        <button
            onClick={onClick}
            className="absolute right-4 -top-[15%] transform -translate-y-1/2 z-10 bg-[#3D4445] hover:bg-gray-700 text-white p-2 rounded-md transition-colors"
            style={{ marginRight: "-20px" }}
        >
            <ChevronRight className="w-5 h-5" />
        </button>
    )
    const sliderSettings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 3,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
        responsive: [
            {
                breakpoint: 1536,
                settings: { slidesToShow: 3 },
            },
            {
                breakpoint: 1280,
                settings: { slidesToShow: 3 },
            },
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2 },
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 1 },
            },
            {
                breakpoint: 640,
                settings: { slidesToShow: 1 },
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: 1 },
            },
        ],
    }
    return (
        <section className="px-6">
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-base font-bold text-white flex items-center">
                    Live Sports
                </h2>
                <button className="text-gray hover:text-white text-sm transition-colors p-2 rounded-md bg-[#3D4445] flex item-center  mr-20">All <ChevronRight className="w-5 h-5" /></button>
            </div>
            <div className="">
                <Slider {...sliderSettings}>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((game) => (
                        <LiveSportsCard key={game.id} />
                    ))}
                </Slider>
            </div>
        </section>
    )
}

export default LiveSports