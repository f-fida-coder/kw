const HeroBanner = () => {
    return (
        // <section className="relative bg-gradient-to-r from-green-600 via-green-700 to-green-800 mx-6 mt-6 rounded-2xl overflow-hidden">
        //     <div className="relative z-10 flex items-center justify-between p-8">
        //         {/* Left Content */}
        //         <div className="flex items-center space-x-8">
        //             {/* Green Coin Logo */}
        //             <div className="relative">
        //                 <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center relative">
        //                     <div className="w-20 h-20 bg-gradient-to-br from-green-300 to-green-500 rounded-full flex items-center justify-center">
        //                         <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
        //                             <span className="text-green-600 font-bold text-xl">B</span>
        //                         </div>
        //                     </div>
        //                     {/* Crown decoration */}
        //                     <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
        //                         <div className="w-8 h-6 bg-yellow-400 rounded-t-lg relative">
        //                             <div className="absolute top-0 left-1 w-1 h-2 bg-yellow-500"></div>
        //                             <div className="absolute top-0 left-3 w-1 h-3 bg-yellow-500"></div>
        //                             <div className="absolute top-0 right-3 w-1 h-3 bg-yellow-500"></div>
        //                             <div className="absolute top-0 right-1 w-1 h-2 bg-yellow-500"></div>
        //                         </div>
        //                     </div>
        //                 </div>
        //             </div>

        //             {/* Text Content */}
        //             <div className="text-white">
        //                 <h1 className="text-4xl font-bold mb-4">Stay Untamed</h1>
        //                 <p className="text-lg mb-2">Sign Up & Get</p>
        //                 <p className="text-3xl font-bold text-green-300 mb-2">UP TO $20,000.00</p>
        //                 <p className="text-lg mb-6">in Casino or Sports</p>
        //                 <button className="bg-green-400 hover:bg-green-500 text-black font-bold px-8 py-3 rounded-lg transition-colors">
        //                     Join Now
        //                 </button>
        //             </div>
        //         </div>

        //         {/* Right Content - People */}
        //         <div className="flex items-center space-x-4">
        //             <div className="flex space-x-2">
        //                 {/* Person 1 */}
        //                 <div className="w-24 h-32 bg-gray-700 rounded-lg flex items-end justify-center relative overflow-hidden">
        //                     <div className="w-full h-20 bg-gradient-to-t from-blue-900 to-blue-700 flex items-center justify-center">
        //                         <span className="text-white text-xs font-bold">BC.GAME</span>
        //                     </div>
        //                     <div className="absolute top-2 w-8 h-8 bg-gray-600 rounded-full"></div>
        //                 </div>

        //                 {/* Person 2 */}
        //                 <div className="w-24 h-32 bg-gray-700 rounded-lg flex items-end justify-center relative overflow-hidden">
        //                     <div className="w-full h-20 bg-gradient-to-t from-blue-900 to-blue-700 flex items-center justify-center">
        //                         <span className="text-white text-xs font-bold">BC.GAME</span>
        //                     </div>
        //                     <div className="absolute top-2 w-8 h-8 bg-gray-600 rounded-full"></div>
        //                 </div>

        //                 {/* Person 3 */}
        //                 <div className="w-24 h-32 bg-gray-700 rounded-lg flex items-end justify-center relative overflow-hidden">
        //                     <div className="w-full h-20 bg-gradient-to-t from-blue-900 to-blue-700 flex items-center justify-center">
        //                         <span className="text-white text-xs font-bold">BC.GAME</span>
        //                     </div>
        //                     <div className="absolute top-2 w-8 h-8 bg-gray-600 rounded-full"></div>
        //                 </div>
        //             </div>

        //             {/* Decorative Elements */}
        //             <div className="flex flex-col space-y-4">
        //                 <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
        //                     <span className="text-white text-xs font-bold">SHOP</span>
        //                 </div>
        //                 <div className="text-green-400 font-bold text-right">
        //                     <div>Messi</div>
        //                     <div className="text-sm">Barca</div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </section>
        <div className="p-5">
            <div className="relative overflow-hidden rounded-xl bg-layer4 mx-4  bg-cover bg-repeat-x sm:mx-0 aspect-[4.6]" style={{ backgroundImage: 'linear-gradient(to right, rgb(46, 112, 81), transparent 40%), url("https://bcgame.top/assets/bg-MbHTwwG-.png")' }} bis_skin_checked={1}>
                <img className="absolute bottom-0 h-full -right-3 lg:right-0 lg:h-full" src="https://bcgame.top/assets/banner-DhIfa1XG.png" />
                <img className="absolute rounded-lg right-[2%] top-[50%] w-[5.3%] translate-y-[-50%]" src="https://bcgame.top/assets/icon-CBfRnWHz.png" />
                <img className="absolute left-0 top-0 hidden h-[96%] sm:block" src="https://bcgame.top/assets/logo-DSfozZji.png" />
                <div className="absolute top-0 flex h-full flex-col py-4 left-3 origin-top sm:left-[14%] sm:top-[6%] sm:h-auto sm:items-center sm:py-0 sm:text-center" bis_skin_checked={1} style={{ transform: 'scale(0.97089)' }}>
                    <p className="text-2xl font-extrabold text-primary sm:text-3xl">Stay Untamed</p>
                    <div className="rounded-xl text-lg font-semibold mt-3 p-0 sm:mt-4 sm:bg-[#B0FFD833] sm:px-15 sm:py-3 sm:backdrop-blur-sm dark:sm:bg-black_alpha20" bis_skin_checked={1}>
                        <div className="text-base font-semibold sm:text-lg" bis_skin_checked={1}>Sign Up &amp; Get</div>
                        <span className="text-xl font-extrabold sm:mt-1 sm:text-2xl">UP TO</span><span className="text-xl font-extrabold ml-1 bg-gradient-to-r sm:text-2xl from-[#9FE871] to-[#24EE89] text-transparent bg-clip-text">$20,000.00</span>
                        <div className="text-base font-semibold sm:text-lg" bis_skin_checked={1}>in Casino or Sports</div>
                    </div>
                    <button className="button button-brand button-m h-10 border-solid mt-auto w-28 border-[2px] border-white_alpha10 sm:mt-5 sm:w-60 sm:border-none" type="button">Join Now</button>
                </div>
            </div>
        </div>

    )
}

export default HeroBanner
