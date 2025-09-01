export const GameCard = ({ game, showDealer = false }) => (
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