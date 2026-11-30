import { useState } from 'react'
import './room1.css'

function Room1({ roomImage, started, setFoundObjects, onPassage }) {
    const [activePanel, setActivePanel] = useState(null)
    const [scrollAnswer, setScrollAnswer] = useState('')
    const [scrollFeedback, setScrollFeedback] = useState('')
    const [scrollSolved, setScrollSolved] = useState(false)
    const [anubisUnlocked, setAnubisUnlocked] = useState(false)
    const [sarcophagusAnswer, setSarcophagusAnswer] = useState('')
    const [sarcophagusFeedback, setSarcophagusFeedback] = useState('')
    const [sarcophagusOpened, setSarcophagusOpened] = useState(false)
    const [gateOpened, setGateOpened] = useState(false)

    const openPanel = (panel) => setActivePanel(panel)
    const closePanel = () => setActivePanel(null)

    const discoverScroll = () => {
        setFoundObjects((previous) => {
            if (previous.includes('scroll')) return previous
            return [...previous, 'scroll']
        })
        openPanel('scroll')
    }

    const checkScrollAnswer = () => {
        if (scrollAnswer.trim().toLowerCase() === 'anubis') {
            setScrollSolved(true)
            setAnubisUnlocked(true)
            setScrollFeedback('Wypowiedziane imię odbiło się echem od kamiennych ścian. W półmroku coś drgnęło, jakby strażnik grobowca usłyszał swoje wezwanie.')
        } else {
            setScrollFeedback('To nie jest poprawna odpowiedź. Spróbuj ponownie.')
        }
    }

    const discoverSarcophagus = () => {
        setSarcophagusAnswer('')
        setSarcophagusFeedback('')
        openPanel('sarcophagus')
    }

    const checkSarcophagusAnswer = () => {
        if (sarcophagusAnswer.trim().toUpperCase() === 'HORUS') {
            setSarcophagusOpened(true)
            setSarcophagusFeedback('Kamienne wieko zaczyna drżeć. Po chwili rozlega się głuchy trzask, a przed Tobą ukazuje się zawartość sarkofagu.')
        } else {
            setSarcophagusFeedback('Zamek pozostaje nieruchomy. To nie jest właściwe hasło.')
        }
    }

    const discoverGate = () => openPanel('gate')

    const openGate = () => setGateOpened(true)

    return (
        <div className="room1-scene">
            <img
                src={gateOpened ? '/images/pharaoh-chamber-open.png' : roomImage}
                alt="Komnata faraona"
                className="game-main-image"
            />

            {started && (
                <>
                    <button
                        type="button"
                        className="game-interactive-object game-scroll-object"
                        title="Zbadaj zwój"
                        aria-label="Zbadaj zwój"
                        onClick={discoverScroll}
                    />

                    {anubisUnlocked && (
                        <button
                            type="button"
                            className="game-interactive-object game-anubis-object"
                            title="Zbadaj posąg Anubisa"
                            aria-label="Zbadaj posąg Anubisa"
                            onClick={() => openPanel('anubis')}
                        />
                    )}

                    {anubisUnlocked && (
                        <button
                            type="button"
                            className="game-interactive-object game-hieroglyphs-object"
                            title="Zbadaj hieroglify"
                            aria-label="Zbadaj hieroglify"
                            onClick={() => openPanel('hieroglyphs')}
                        />
                    )}

                    {scrollSolved && (
                        <button
                            type="button"
                            className="game-interactive-object game-sarcophagus-object"
                            title="Zbadaj sarkofag"
                            aria-label="Zbadaj sarkofag"
                            onClick={discoverSarcophagus}
                        />
                    )}

                    {sarcophagusOpened && (
                        <button
                            type="button"
                            className="game-interactive-object game-gate-object"
                            title="Zbadaj bramę"
                            aria-label="Zbadaj bramę"
                            onClick={discoverGate}
                        />
                    )}

                    {gateOpened && (
                        <button
                            type="button"
                            className="game-passage-button"
                            aria-label="Przejdź dalej"
                            onClick={onPassage}
                        />
                    )}

                    {activePanel && (
                        <div className="game-panel-overlay" onClick={closePanel}>
                            <div className="game-panel" onClick={(event) => event.stopPropagation()}>
                                <button
                                    type="button"
                                    className="game-panel-close"
                                    onClick={closePanel}
                                    aria-label="Zamknij okno"
                                >
                                    ×
                                </button>

                                {activePanel === 'scroll' && (
                                    <>
                                        <h2>Stary zwój faraona</h2>

                                        {!scrollSolved ? (
                                            <div className="game-scroll-content">
                                                <p className="game-scroll-subtitle">TAJEMNICZY PAPIRUS</p>
                                                <p>
                                                    Odnalazłeś stary papirus pokryty starożytnymi znakami.
                                                    Znajduje się na nim zagadka:
                                                </p>

                                                <div className="game-riddle">
                                                    <p>Jestem strażnikiem krainy umarłych.</p>
                                                    <p>Mam głowę szakala i czuwam nad duszami zmarłych.</p>
                                                    <p>Towarzyszę im w drodze do sądu Ozyrysa.</p>
                                                    <strong>Kim jestem?</strong>
                                                </div>

                                                <input
                                                    type="text"
                                                    value={scrollAnswer}
                                                    onChange={(event) => setScrollAnswer(event.target.value)}
                                                    placeholder="Wpisz odpowiedź..."
                                                    className="game-riddle-input"
                                                />

                                                <button
                                                    type="button"
                                                    className="game-riddle-button"
                                                    onClick={checkScrollAnswer}
                                                >
                                                    Sprawdź odpowiedź
                                                </button>

                                                {scrollFeedback && (
                                                    <p className="game-riddle-feedback">{scrollFeedback}</p>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="game-scroll-content">
                                                <p className="game-scroll-subtitle">ZAGADKA ROZWIĄZANA</p>
                                                <h3>Gratulacje!</h3>
                                                <p>
                                                    Wypowiedziane imię zdaje się poruszyć coś w głębi komnaty.
                                                    Wśród nieruchomych kamiennych postaci jedna przykuwa Twoją uwagę.
                                                    Przez chwilę masz wrażenie, że jej spojrzenie podąża za Tobą...
                                                </p>
                                            </div>
                                        )}
                                    </>
                                )}

                                {activePanel === 'anubis' && (
                                    <>
                                        <h2>Posąg Anubisa</h2>
                                        <p>
                                            Za posągiem dostrzegasz ukrytą kamienną tabliczkę.
                                            Wyryto na niej tajemnicze symbole.
                                        </p>

                                        <div className="game-object-image">
                                            <img
                                                src="/images/stone-tablet.png"
                                                alt="Kamienna tabliczka z egipskimi hieroglifami"
                                            />
                                        </div>

                                        <p>
                                            Na powierzchni tabliczki wyryto rzędy tajemniczych znaków.
                                            Wygląda na to, że ktoś zadbał, by przetrwały próbę czasu.
                                        </p>
                                    </>
                                )}

                                {activePanel === 'hieroglyphs' && (
                                    <>
                                        <h2>Starożytne hieroglify</h2>
                                        <p>
                                            Kamienna ściana pokryta jest znakami, które przetrwały tysiące lat.
                                            Pięć z nich wyrzeźbiono głębiej niż pozostałe, jakby miały szczególne znaczenie.
                                        </p>

                                        <div className="game-object-image">
                                            <img
                                                src="/images/hieroglyphs.png"
                                                alt="Starożytne symbole wyryte w kamiennej ścianie"
                                            />
                                        </div>

                                        <p>
                                            Przesuwasz dłonią po zimnym kamieniu. Nagle uświadamiasz sobie,
                                            że widziałeś już te znaki... gdzieś w pobliżu strażnika grobowca.
                                            Być może kamień skrywa wiadomość, której znaczenie wciąż pozostaje
                                            przed Tobą ukryte.
                                        </p>
                                    </>
                                )}

                                {activePanel === 'sarcophagus' && (
                                    <>
                                        <h2>Kamienny sarkofag</h2>

                                        {!sarcophagusOpened ? (
                                            <div className="game-scroll-content">
                                                <p>
                                                    Na wieku sarkofagu dostrzegasz pięć zagłębionych znaków.
                                                    Wyglądają jak starożytne zabezpieczenie.
                                                </p>
                                                <p>Pod nimi wyryto krótką inskrypcję:</p>

                                                <div className="game-riddle">
                                                    <p>
                                                        Tylko imię tego, który widzi wszystko
                                                        z wysokości nieba, otworzy drogę do wnętrza.
                                                    </p>
                                                </div>

                                                <input
                                                    type="text"
                                                    value={sarcophagusAnswer}
                                                    onChange={(event) => setSarcophagusAnswer(event.target.value)}
                                                    placeholder="Wpisz hasło..."
                                                    className="game-riddle-input"
                                                />

                                                <button
                                                    type="button"
                                                    className="game-riddle-button"
                                                    onClick={checkSarcophagusAnswer}
                                                >
                                                    Otwórz sarkofag
                                                </button>

                                                {sarcophagusFeedback && (
                                                    <p className="game-riddle-feedback">{sarcophagusFeedback}</p>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="game-scroll-content">
                                                <h3>Sarkofag został otwarty</h3>
                                                <p>
                                                    Wewnątrz, pośród starych tkanin i pyłu,
                                                    spoczywa niewielki klucz.
                                                </p>
                                                <p>
                                                    Na powierzchni klucza dostrzegasz znajomy symbol.
                                                    Przypomina znak wyryty na kamiennym przejściu.
                                                    Być może nie jest to zwykły klucz...
                                                </p>
                                            </div>
                                        )}
                                    </>
                                )}

                                {activePanel === 'gate' && (
                                    <>
                                        <h2>Kamienna brama</h2>

                                        {!gateOpened ? (
                                            <div className="game-scroll-content">
                                                <p>
                                                    Za ciężką kratą majaczy ciemny korytarz.
                                                    Na zamku dostrzegasz ślady dawnego mechanizmu.
                                                </p>
                                                <p>
                                                    Klucz znaleziony w sarkofagu zdaje się pasować
                                                    do tajemniczego otworu.
                                                </p>
                                                <button
                                                    type="button"
                                                    className="game-riddle-button"
                                                    onClick={openGate}
                                                >
                                                    Przekręć klucz
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="game-scroll-content">
                                                <h3>Brama została otwarta</h3>
                                                <p>
                                                    Zamek ustępuje z głuchym szczękiem.
                                                    Ciężka krata powoli unosi się, odsłaniając
                                                    przejście skąpane w mroku.
                                                </p>
                                                <p>Po drugiej stronie czeka kolejna tajemnica...</p>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default Room1
