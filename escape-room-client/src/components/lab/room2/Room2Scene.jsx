import { ImageWithFallback, ItemIcon } from '../room1/ImageWithFallback'
import {
    OBRAZY,
    PRZEDMIOTY,
    UKLAD,
    SEKWENCJA_SYMBOLI,
} from './data'

const pozycja = ([x, y, w, h]) => ({
    left: `${x}%`,
    top: `${y}%`,
    width: `${w}%`,
    height: `${h}%`,
})

function Tlo({ alt = 'Laboratorium chemiczne – pomieszczenie 2' }) {
    return (
        <ImageWithFallback
            key={OBRAZY.pokoj}
            src={OBRAZY.pokoj}
            alt={alt}
            className="lab2-bg"
            fallback={
                <div
                    className="lab2-bg lab2-bg-fallback"
                    role="img"
                    aria-label={alt}
                />
            }
        />
    )
}

function Hotspot({
    id,
    rect,
    label,
    room,
    dnd,
    className = '',
    children,
}) {
    return (
        <button
            type="button"
            className={`lab2-hotspot ${className} ${dnd.nadCelem === id ? 'is-target' : ''
                }`}
            style={rect ? pozycja(rect) : undefined}
            aria-label={label}
            title={label}
            data-label={label}
            onClick={() => room.kliknij(id)}
            {...dnd.propsCelu(id)}
        >
            {children}
        </button>
    )
}

function Wroc({ room }) {
    return (
        <button
            type="button"
            className="lab2-back"
            onClick={() => room.wrocDoPokoju?.()}
        >
            ← Wróć do laboratorium
        </button>
    )
}

function Wyjscie({ room }) {
    return (
        <button
            type="button"
            className="lab2-exit"
            aria-label="Przejdź do kolejnego pomieszczenia"
            title="Przejdź dalej"
            onClick={() => room.kliknij('wyjscie')}
        />
    )
}

function WidokPokoj({ room, dnd }) {
    const { stan } = room
    const u = UKLAD.pokoj

    return (
        <>
            <Tlo />

            {!stan.kombinezonOtwarty && (
                <Hotspot
                    id="kombinezon"
                    rect={u.kombinezon}
                    label="Żółty kombinezon ochronny"
                    room={room}
                    dnd={dnd}
                    className="lab2-hotspot--suit"
                />
            )}

            {stan.kombinezonOtwarty && !stan.kartaZabrana && (
                <Hotspot
                    id="karta"
                    rect={u.kombinezon}
                    label="Karta dostępu – zabierz"
                    room={room}
                    dnd={dnd}
                    className="lab2-pickup"
                >
                    <ItemIcon przedmiot={PRZEDMIOTY.karta} />
                    <span>Karta dostępu</span>
                </Hotspot>
            )}

            <Hotspot
                id="szafka"
                rect={u.szafka}
                label={
                    stan.szafkaOtwarta
                        ? 'Otwarta szafka laboratoryjna'
                        : 'Zamknięta szafka laboratoryjna'
                }
                room={room}
                dnd={dnd}
                className={stan.szafkaOtwarta ? 'lab2-cabinet is-open' : 'lab2-cabinet'}
            />

            <Hotspot
                id="tablicaReakcji"
                rect={u.odczynniki}
                label="Tabela reakcji chemicznych"
                room={room}
                dnd={dnd}
                className="lab2-hotspot--board"
            />

            <Hotspot
                id="stolMieszania"
                rect={u.stolMieszania}
                label="Stanowisko mieszania odczynników"
                room={room}
                dnd={dnd}
                className="lab2-hotspot--mixing-table"
            />

            <Hotspot
                id="reaktor"
                rect={u.reaktor}
                label={
                    stan.reaktorUruchomiony
                        ? 'Uruchomiony reaktor'
                        : 'Reaktor laboratoryjny'
                }
                room={room}
                dnd={dnd}
                className="lab2-reactor"
            />

            <Hotspot
                id="platforma"
                rect={u.platforma}
                label={
                    stan.mieszankaGotowa
                        ? 'Odblokowany panel sterowania reaktorem'
                        : 'Zablokowany panel podłogowy'
                }
                room={room}
                dnd={dnd}
                className="lab2-hotspot--platform"
            />

            <Hotspot
                id="drzwi"
                rect={u.drzwi}
                label={
                    stan.drzwiOtwarte
                        ? 'Otwarte drzwi'
                        : stan.preparatWReaktorze
                            ? 'Zablokowane drzwi – użyj czytnika dostępu'
                            : 'Drzwi bezpieczeństwa'
                }
                room={room}
                dnd={dnd}
                className={stan.drzwiOtwarte ? 'lab2-door is-open' : 'lab2-door'}
            />

            {stan.drzwiOtwarte && <Wyjscie room={room} />}
        </>
    )
}

function WidokSzafka({ room, dnd }) {
    const { stan } = room

    return (
        <>
            <Tlo alt="Zbliżenie na szafkę laboratoryjną" />

            <div className="lab2-zoom-surface lab2-cabinet-view">
                <div className="lab2-zoom-heading">
                    <span>MAGAZYN ODCZYNNIKÓW</span>
                    <strong>Szafka laboratoryjna</strong>
                </div>

                <div className="lab2-cabinet-shelves">
                    {!stan.notatkaZabrana && (
                        <Hotspot
                            id="notatka"
                            label="Notatka z recepturą – zabierz"
                            room={room}
                            dnd={dnd}
                            className="lab2-zoom-item lab2-note-item"
                        >
                            <ItemIcon przedmiot={PRZEDMIOTY.notatka} />
                            <span>Protokół A-17</span>
                        </Hotspot>
                    )}

                    {!stan.stabilizatorZabrany && (
                        <Hotspot
                            id="stabilizator"
                            label="Stabilizator – zabierz"
                            room={room}
                            dnd={dnd}
                            className="lab2-zoom-item lab2-stabilizer-item"
                        >
                            <ItemIcon przedmiot={PRZEDMIOTY.stabilizator} />
                            <span>Stabilizator</span>
                        </Hotspot>
                    )}

                    {stan.notatkaZabrana && stan.stabilizatorZabrany && (
                        <p className="lab2-empty-shelf">
                            Na półkach nie ma już żadnych przedmiotów.
                        </p>
                    )}
                </div>
            </div>

            <Wroc room={room} />
        </>
    )
}

const SYMBOLE_REAKCJI = [
    { id: 'sniezynka', znak: '❄', nazwa: 'Śnieżynka' },
    { id: 'plomien', znak: '♨', nazwa: 'Płomień' },
    { id: 'biohazard', znak: '☣', nazwa: 'Biohazard' },
    { id: 'lisc', znak: '❧', nazwa: 'Liść' },
]

function WidokMieszania({ room }) {
    const { stan } = room
    const liczbaReakcji = Array.isArray(stan.reakcje)
        ? stan.reakcje.length
        : 0

    return (
        <>
            <Tlo alt="Zbliżenie na stanowisko mieszania odczynników" />

            <div className="lab2-zoom-surface lab2-mixing-view">
                <div className="lab2-zoom-heading">
                    <span>STANOWISKO A-17</span>
                    <strong>Moduł reakcji chemicznych</strong>
                </div>

                <p className="lab2-instruction">
                    Dobierz dwa symbole, aby przeprowadzić reakcję.
                    Wykonaj trzy prawidłowe reakcje zgodnie z protokołem.
                </p>

                <div className="lab2-reaction-symbols">
                    {SYMBOLE_REAKCJI.map((symbol) => (
                        <button
                            type="button"
                            key={symbol.id}
                            className="lab2-reaction-symbol"
                            onClick={() => room.wybierzSymbol(symbol.id)}
                            aria-label={symbol.nazwa}
                            title={symbol.nazwa}
                        >
                            <span>{symbol.znak}</span>
                            <small>{symbol.nazwa}</small>
                        </button>
                    ))}
                </div>

                <div className="lab2-reaction-status">
                    <span>Wykonane reakcje</span>
                    <strong>{liczbaReakcji} / 3</strong>
                </div>

                <div className="lab2-reaction-progress">
                    <span style={{ width: `${Math.min(liczbaReakcji, 3) * 33.333}%` }} />
                </div>

                {stan.mieszankaGotowa && (
                    <p className="lab2-success">
                        Preparat został przygotowany. Odblokowano panel sterowania na podłodze.
                    </p>
                )}
            </div>

            <Wroc room={room} />
        </>
    )
}

const KOLEJNOSC_WYSWIETLANIA = [
    'trojkat',
    'kolo',
    'kwadrat',
    'romb',
]

const OZNACZENIA_SEKWENCJI = {
    trojkat: '△',
    kolo: '○',
    kwadrat: '□',
    romb: '◇',
}

function WidokPlatforma({ room }) {
    const { stan } = room

    return (
        <>
            <Tlo alt="Zbliżenie na panel sterowania reaktorem" />

            <div className="lab2-zoom-surface lab2-platform-view">
                <div className="lab2-zoom-heading">
                    <span>STEROWANIE REAKTOREM</span>
                    <strong>Sekwencja aktywacji</strong>
                </div>

                <p className="lab2-instruction">
                    Wprowadź symbole w odpowiedniej kolejności.
                </p>

                <div className="lab2-platform-symbols">
                    {KOLEJNOSC_WYSWIETLANIA.map((symbol) => (
                        <button
                            type="button"
                            key={symbol}
                            className={`lab2-platform-symbol ${stan.sekwencja?.includes(symbol) ? 'is-selected' : ''
                                }`}
                            onClick={() => room.kliknijSymbolPlatformy(symbol)}
                            aria-label={`Symbol ${symbol}`}
                        >
                            {OZNACZENIA_SEKWENCJI[symbol] ?? symbol}
                        </button>
                    ))}
                </div>

                <div className="lab2-platform-status">
                    {stan.reaktorUruchomiony
                        ? 'REAKTOR URUCHOMIONY'
                        : `Wprowadzone symbole: ${stan.sekwencja?.length ?? 0} / 4`}
                </div>
            </div>

            <Wroc room={room} />
        </>
    )
}

function WidokDrzwi({ room, dnd }) {
    const { stan } = room

    return (
        <>
            <Tlo alt="Zbliżenie na drzwi bezpieczeństwa laboratorium" />

            <div className="lab2-zoom-surface lab2-door-view">
                <div className="lab2-zoom-heading">
                    <span>STREFA BEZPIECZEŃSTWA</span>
                    <strong>Śluza wyjściowa</strong>
                </div>

                <div className="lab2-door-status">
                    <span className={stan.drzwiOtwarte ? 'is-online' : 'is-locked'}>
                        {stan.drzwiOtwarte ? 'DOSTĘP PRZYZNANY' : 'DOSTĘP ZABLOKOWANY'}
                    </span>
                </div>

                {!stan.drzwiOtwarte && (
                    <Hotspot
                        id="czytnik"
                        label="Czytnik kart i preparatu"
                        room={room}
                        dnd={dnd}
                        className="lab2-reader"
                    >
                        <span>▣</span>
                        <small>CZYTNIK</small>
                    </Hotspot>
                )}

                {stan.drzwiOtwarte && (
                    <>
                        <p className="lab2-door-open-message">
                            Zamek zwolnił blokadę. Drzwi są otwarte.
                        </p>
                        <Wyjscie room={room} />
                    </>
                )}
            </div>

            <Wroc room={room} />
        </>
    )
}

const WIDOKI = {
    pokoj: WidokPokoj,
    szafka: WidokSzafka,
    mieszanie: WidokMieszania,
    stolMieszania: WidokMieszania,
    platforma: WidokPlatforma,
    drzwi: WidokDrzwi,
}

export function Room2Scene({ room, dnd }) {
    const Widok = WIDOKI[room.widok] ?? WidokPokoj
    return (
        <div
            className={`lab2-stage lab2-stage--${room.widok} ${dnd.trwa ? 'is-dragging' : ''
                } ${room.wybrany ? 'is-aiming' : ''}`}
        >
            <Widok room={room} dnd={dnd} />

            {dnd.trwa &&
                dnd.pozycjaKursora &&
                dnd.przeciaganyPrzedmiot &&
                PRZEDMIOTY[dnd.przeciaganyPrzedmiot] && (
                    <div
                        className="lab2-drag-preview"
                        style={{
                            left: `${dnd.pozycjaKursora.x}px`,
                            top: `${dnd.pozycjaKursora.y}px`,
                        }}
                    >
                        <ItemIcon
                            przedmiot={PRZEDMIOTY[dnd.przeciaganyPrzedmiot]}
                        />
                        <span>
                            {PRZEDMIOTY[dnd.przeciaganyPrzedmiot].nazwa}
                        </span>
                    </div>
                )}
        </div>
    )
}