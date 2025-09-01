import React from 'react'

const LiveSportsCard = () => {
    return (
        <div bis_skin_checked={1} className=' px-2'>
            <div bis_skin_checked={1} className='bg-[#323738] rounded-xl' >
                <div className="relative flex h-full w-full cursor-pointer flex-col rounded-xl bg-layer4 px-3 py-2.5" bis_skin_checked={1}>

                    <div className="absolute flex h-6 items-center rounded-md text-brand right-2 top-2.5 px-1.5" style={{ background: 'rgba(49, 238, 137, 0.66)' }} bis_skin_checked={1}>
                        <svg width={7} height={8} viewBox="0 0 7 8"><path d="M6.00976 3.14495L1.51853 0.42138C0.852092 0.0172424 0 0.497043 0 1.27644V6.72358C0 7.50297 0.852091 7.98278 1.51852 7.57864L6.00976 4.85507C6.65173 4.46577 6.65173 3.53425 6.00976 3.14495Z" className="fill-brand" />
                        </svg>
                        <span className="ml-0.5 text-sm">Live</span>
                    </div>
                    <div className="flex flex-col justify-between flex-grow" bis_skin_checked={1}>
                        <div className="flex flex-1 items-center center" bis_skin_checked={1}>
                            <div className="mt-4 flex w-full items-center justify-between" bis_skin_checked={1}>
                                <div className="flex flex-none flex-col items-center justify-center w-1/3" bis_skin_checked={1}>
                                    <div className="sports-banner-match-icon h-8 w-8" bis_skin_checked={1}>
                                        <div bis_skin_checked={1}>
                                            <img alt="icon" src="https://d1bvoel1nv172p.cloudfront.net/competitors/images/normal/medium/877927.png" />
                                        </div>
                                    </div>
                                    <p className="text-center text-xs font-semibold mt-1.5">Gujarat Titans</p>
                                </div>
                                <div className="flex flex-none flex-col items-center justify-center w-1/3" bis_skin_checked={1}>
                                    <p className="text-2xl">
                                        <span className="font-semibold text-sm">217</span>
                                        <span className="mx-1 text-sm">:</span>
                                        <span className="font-semibold text-sm">159</span>
                                    </p>
                                    <p className="mt-2 text-center text-xs text-gray-400">Second innings, away team</p>
                                </div>
                                <div className="flex flex-none flex-col items-center justify-center w-1/3" bis_skin_checked={1}>
                                    <div className="sports-banner-match-icon h-8 w-8" bis_skin_checked={1}>
                                        <div bis_skin_checked={1}><img alt="icon" src="https://d1bvoel1nv172p.cloudfront.net/competitors/images/normal/medium/152320.png" />
                                        </div>
                                    </div>
                                    <p className="text-center text-xs font-semibold mt-1.5">Rajasthan Royals</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4 flex w-full items-center justify-between gap-2" bis_skin_checked={1}>
                            <div className="flex h-10 flex-1 items-center justify-center rounded-lg font-semibold" style={{ background: 'rgba(252, 60, 60, 0.15)' }} bis_skin_checked={1}>
                                <span className='text-sm' >1</span>
                                <span className="ml-2 text-error text-sm">1.04</span>
                            </div>
                            <div className="flex h-10 flex-1 items-center justify-center rounded-lg font-semibold" style={{ background: 'rgba(252, 60, 60, 0.15)' }} bis_skin_checked={1}>
                                <span className='text-sm' >2</span>
                                <span className="ml-2 text-error text-sm">9.0</span>
                            </div>
                            <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-layer5 font-semibold" bis_skin_checked={1}>
                                <span>+</span>
                                <span>2</span>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LiveSportsCard