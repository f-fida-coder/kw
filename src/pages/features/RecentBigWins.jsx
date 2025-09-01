import { useState } from "react";
import { img1, img10, img11, img12, img13, img14, img15, img16, img17, img18, img2, img3, img4, img5, img6, img7, img8, img9 } from "../../assets";
import Marquee from "react-fast-marquee";
const tabs = ["All", "BC Originals", "Slots", "Live Casino"];

const games = [
    { name: "Roulette", user: "xipzcn...", amount: "K USDT", token: "", img: img1, category: "Live Casino" },
    { name: "Big Bass", user: "Hidden", amount: "168.25K BCD", img: img2, category: "Slots" },
    { name: "Blackjack", user: "Hidden", amount: "64.84 ETH", img: img3, category: "Live Casino" },
    { name: "Blackjack", user: "Hidden", amount: "160K USDT", img: img4, category: "Live Casino" },
    { name: "Bonanza", user: "Ubsylift...", amount: "65.9K NEAR", img: img5, category: "Slots" },
    { name: "Sweet Bonanza", user: "Oblpud...", amount: "502K USDT", img: img6, category: "Slots" },
    { name: "Roulette", user: "xipzcn...", amount: "K USDT", token: "", img: img7, category: "Live Casino" },
    { name: "Big Bass", user: "Hidden", amount: "168.25K BCD", img: img8, category: "Slots" },
    { name: "Blackjack", user: "Hidden", amount: "64.84 ETH", img: img9, category: "Live Casino" },
    { name: "Blackjack", user: "Hidden", amount: "160K USDT", img: img10, category: "Live Casino" },
    { name: "Bonanza", user: "Ubsylift...", amount: "65.9K NEAR", img: img11, category: "Slots" },
    { name: "Sweet Bonanza", user: "Oblpud...", amount: "502K USDT", img: img12, category: "Slots" },
    { name: "Roulette", user: "xipzcn...", amount: "K USDT", token: "", img: img13, category: "Live Casino" },
    { name: "Big Bass", user: "Hidden", amount: "168.25K BCD", img: img14, category: "Slots" },
    { name: "Blackjack", user: "Hidden", amount: "64.84 ETH", img: img15, category: "Live Casino" },
    { name: "Blackjack", user: "Hidden", amount: "160K USDT", img: img16, category: "BC Originals" },
    { name: "Bonanza", user: "Ubsylift...", amount: "65.9K NEAR", img: img17, category: "BC Originals" },
    { name: "Sweet Bonanza", user: "Oblpud...", amount: "502K USDT", img: img18, category: "BC Originals" },
    { name: "Roulette", user: "xipzcn...", amount: "K USDT", token: "", img: img1, category: "Live Casino" },
    { name: "Big Bass", user: "Hidden", amount: "168.25K BCD", img: img2, category: "Slots" },
    { name: "Blackjack", user: "Hidden", amount: "64.84 ETH", img: img3, category: "Live Casino" },
    { name: "Blackjack", user: "Hidden", amount: "160K USDT", img: img4, category: "Live Casino" },
    { name: "Bonanza", user: "Ubsylift...", amount: "65.9K NEAR", img: img5, category: "Slots" },
    { name: "Sweet Bonanza", user: "Oblpud...", amount: "502K USDT", img: img6, category: "Slots" },
    { name: "Roulette", user: "xipzcn...", amount: "K USDT", token: "", img: img7, category: "Live Casino" },
    { name: "Big Bass", user: "Hidden", amount: "168.25K BCD", img: img8, category: "Slots" },
    { name: "Blackjack", user: "Hidden", amount: "64.84 ETH", img: img9, category: "Live Casino" },
    { name: "Blackjack", user: "Hidden", amount: "160K USDT", img: img10, category: "Live Casino" },
    { name: "Bonanza", user: "Ubsylift...", amount: "65.9K NEAR", img: img11, category: "Slots" },
    { name: "Sweet Bonanza", user: "Oblpud...", amount: "502K USDT", img: img12, category: "Slots" },
    { name: "Roulette", user: "xipzcn...", amount: "K USDT", token: "", img: img13, category: "Live Casino" },
    { name: "Big Bass", user: "Hidden", amount: "168.25K BCD", img: img14, category: "Slots" },
    { name: "Blackjack", user: "Hidden", amount: "64.84 ETH", img: img15, category: "Live Casino" },
    { name: "Blackjack", user: "Hidden", amount: "160K USDT", img: img16, category: "BC Originals" },
    { name: "Bonanza", user: "Ubsylift...", amount: "65.9K NEAR", img: img17, category: "BC Originals" },
    { name: "Sweet Bonanza", user: "Oblpud...", amount: "502K USDT", img: img18, category: "BC Originals" },
    // Add more as needed...
];

export default function RecentBigWins() {
    const [activeTab, setActiveTab] = useState("All");

    // Filter games based on selected tab/category
    const filteredGames =
        activeTab === "All"
            ? games
            : games.filter((game) => game.category === activeTab);

    return (
        <div className=" p-4 rounded-lg w-full">
            <div className="flex items-center space-x-4 text-white text-sm font-medium w-full overflow-x-auto">
                <span className="text-green-500">●</span>
                <span className="whitespace-nowrap " >Recent Big Wins</span>
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 whitespace-nowrap py-1 ${activeTab === tab ? "text-white border-b-2 border-green-500" : "text-gray-400"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Marquee container */}
            <div className="mt-4 p-3 bg-secondary rounded-lg overflow-hidden">
                <Marquee autoFill >
                    {filteredGames.map((game, idx) => (
                        <div
                            key={idx}
                            className=" rounded-md flex-shrink-0 w-16 text-white text-xs px-1"
                        >
                            <img
                                src={game.img}
                                alt={game.name}
                                className="rounded w-full h-20 object-cover mb-2"
                            />
                            <div className="truncate text-ellipsis text-xs font-semibold text-[#879093]">{game.user}</div>
                            <div className="font-semibold truncate text-ellipsis text-green-500 text-xs font-semibold ">{game.amount}</div>
                        </div>
                    ))}
                </Marquee>
            </div>

            {/* Marquee animation */}
            <style>
                {`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
        }
        `}
            </style>
        </div>
    );
}