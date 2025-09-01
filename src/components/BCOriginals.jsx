import Slider from "react-slick"

const BCOriginals = () => {
  const games = [
    { id: 1, name: "Crash", image: "/api/placeholder/200/150", category: "BC Original", hot: true },
    { id: 2, name: "Limbo", image: "/api/placeholder/200/150", category: "BC Original", hot: false },
    { id: 3, name: "Dice", image: "/api/placeholder/200/150", category: "BC Original", hot: true },
    { id: 4, name: "Plinko", image: "/api/placeholder/200/150", category: "BC Original", hot: false },
    { id: 5, name: "Keno", image: "/api/placeholder/200/150", category: "BC Original", hot: true },
    { id: 6, name: "Wheel", image: "/api/placeholder/200/150", category: "BC Original", hot: false },
  ]

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  return (
    <section className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">BC Originals</h2>
        <button className="text-green-500 hover:text-green-400 text-sm">All →</button>
      </div>

      <Slider {...settings}>
        {games.map((game) => (
          <div bis_skin_checked={1}>
            <div className="relative flex h-full w-full flex-col items-center overflow-hidden rounded-lg group" bis_skin_checked={1}>
              <img className="w-full" src="https://bc.imgix.net/game/image/6c686e4df9.png?_v=4&auto=format&dpr=2&w=200" />
              <div className="absolute flex h-5 items-center rounded-md right-1 bottom-1 bg-black_alpha20 px-1.5" bis_skin_checked={1}>
                <img className="mr-1 w-3" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAMAAADXqc3KAAAAV1BMVEUAAAD///+vv7+zvsKzvcD///+yv8Czv7////////////////+0vsH///+0v8L///+0v8L///////////+zvsGzvcKyvcK0vb+zv8Ozv7////+zvsH///9BsiEjAAAAG3RSTlMAvxC/gHBgIK8gEO/n35+Pj4BgUM+vcHBAQDB6axrrAAAAhUlEQVQoz4XOWRKEIAxF0ciMs23PZP/r7C5RIcTS83lfUQSuvceHHC3Log+LXhSDDCtJuwm7JxnaNNzJDyGT/2LzwZ68YEfxsz5pMECoraut0KV9AWONUkbAgdr7g6hdh3+Nu5GuG9x1OvUKCVevfcDCELtH5hs/4EO8YObDDIupKkxw4geB5Rgg/yXcwgAAAABJRU5ErkJggg==" />
                <span className="text-xs font-semibold text-[white]">3463</span>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  )
}

export default BCOriginals
