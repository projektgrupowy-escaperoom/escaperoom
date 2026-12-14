import { useState } from 'react'

import { ImageWithFallback } from '../room1/ImageWithFallback'

import {
    OBRAZY,
    PRZEDMIOTY,
    UKLAD,
    TECZKI,
    RAPORTY,
    PROCEDURA_AWARYJNA,
} from './data'

const pozycja = ([x, y, w, h]) => ({
    left: `${x}%`,
    top: `${y}%`,
    width: `${w}%`,
    height: `${h}%`,
})

function Tlo({ alt = 'Tajne archiwum projektu EON' }) {
    return (
        <ImageWithFallback
            key={OBRAZY.pokoj}
            src={OBRAZY.pokoj}
            alt={alt}
            className="lab4-bg"
            fallback={
                <div
                    className="lab4-bg lab4-bg-fallback"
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
            className={`lab4-hotspot ${className} ${dnd?.nadCelem === id ? 'is-target' : ''
                }`}
            style={rect ? pozycja(rect) : undefined}
            aria-label={label}
            title={label}
            onClick={() => room.kliknij(id)}
            {...(dnd?.propsCelu?.(id) ?? {})}
        >
            {children}
        </button>
    )
}

function Wroc({ room }) {
    return (
        <button
            type="button"
            className="lab4-back"
            onClick={() => room.wrocDoPokoju?.()}
        >
            ← Wróć do archiwum
        </button>
    )
}

function WidokPokoj({ room, dnd }) {
    const { stan } = room
    const u = UKLAD.pokoj

    return (
        <>
            <Tlo />

            <Hotspot
                id="archiwum"
                rect={u.archiwum}
                label="Szafy archiwalne z dokumentacją projektu EON"
                room={room}
                dnd={dnd}
                className="lab4-hotspot--archive"
            />

            <Hotspot
                id="szuflada"
                rect={u.szuflada}
                label={
                    stan.szufladaOtwarta
                        ? 'Otwarta szuflada archiwalna'
                        : 'Zabezpieczona szuflada archiwalna'
                }
                room={room}
                dnd={dnd}
                className="lab4-hotspot--drawer"
            />

            <Hotspot
                id="dokumenty"
                rect={u.dokumenty}
                label="Prywatna notatka kierownika projektu EON"
                room={room}
                dnd={dnd}
                className="lab4-hotspot--documents"
            />

            <Hotspot
                id="terminal"
                rect={u.terminal}
                label="Główny terminal archiwum"
                room={room}
                dnd={dnd}
                className="lab4-hotspot--terminal"
            />

            <Hotspot
                id="panelAwaryjny"
                rect={u.panelAwaryjny}
                label="Panel procedury awaryjnej"
                room={room}
                dnd={dnd}
                className="lab4-hotspot--emergency"
            />

            <Hotspot
                id="drzwi"
                rect={u.drzwi}
                label={
                    stan.drzwiOtwarte
                        ? 'Odblokowane drzwi wyjściowe'
                        : 'Zablokowane drzwi wyjściowe'
                }
                room={room}
                dnd={dnd}
                className={`lab4-hotspot--door ${stan.drzwiOtwarte ? 'is-open' : ''
                    }`}
            />
        </>
    )
}

// Widok szaf archiwalnych i teczek.
function WidokArchiwum({ room }) {
    const { stan } = room

    return (
        <>
            <Tlo alt="Zbliżenie na archiwalne szafy z dokumentacją EON" />

            <div className="lab4-zoom-surface lab4-archive-view">
                <div className="lab4-zoom-heading">
                    <span>ARCHIWUM BADAWCZE EON</span>
                    <strong>Dokumentacja eksperymentu</strong>
                </div>

                <p className="lab4-instruction">
                    Odczytaj trzy teczki opisujące kolejne etapy projektu.
                    Zapamiętaj przypisane im numery.
                </p>

                <div className="lab4-folders">
                    {TECZKI.map((teczka) => {
                        const odczytana =
                            stan.teczkiOdczytane.includes(teczka.id)

                        return (
                            <button
                                type="button"
                                key={teczka.id}
                                className={`lab4-folder ${odczytana ? 'is-read' : ''
                                    }`}
                                onClick={() =>
                                    room.otworzTeczke(teczka.id)
                                }
                            >
                                <span className="lab4-folder-icon">
                                    📁
                                </span>

                                <strong>{teczka.nazwa}</strong>

                                <small>
                                    {odczytana
                                        ? 'DOKUMENT ODCZYTANY'
                                        : 'Otwórz teczkę'}
                                </small>
                            </button>
                        )
                    })}
                </div>

                <p className="lab4-folder-progress">
                    Odczytane teczki: {stan.teczkiOdczytane.length} / 3
                </p>

                <button
                    type="button"
                    className="lab4-btn"
                    onClick={() => room.kliknij('szuflada')}
                >
                    Przejdź do szuflady archiwalnej →
                </button>
            </div>

            <Wroc room={room} />
        </>
    )
}

// Widok zamkniętej lub otwartej szuflady.
function WidokSzuflada({ room }) {
    const { stan } = room
    const [kod, setKod] = useState('')

    function zatwierdzKod(event) {
        event.preventDefault()
        room.sprawdzKod(kod)
    }

    return (
        <>
            <Tlo alt="Zbliżenie na szufladę archiwalną" />

            <div className="lab4-zoom-surface lab4-drawer-view">
                <div className="lab4-zoom-heading">
                    <span>ARCHIWUM EON · MODUŁ 04</span>
                    <strong>Szuflada zabezpieczona</strong>
                </div>

                {!stan.szufladaOtwarta ? (
                    <>
                        <p className="lab4-instruction">
                            Elektroniczny zamek wymaga trzycyfrowego kodu.
                            Wskazówki znajdują się w archiwalnych teczkach.
                        </p>

                        <form
                            className="lab4-code-form"
                            onSubmit={zatwierdzKod}
                        >
                            <label htmlFor="lab4-code">
                                KOD ARCHIWALNY
                            </label>

                            <input
                                id="lab4-code"
                                type="text"
                                inputMode="numeric"
                                maxLength={3}
                                value={kod}
                                onChange={(event) =>
                                    setKod(
                                        event.target.value
                                            .replace(/\D/g, '')
                                            .slice(0, 3)
                                    )
                                }
                                placeholder="— — —"
                            />

                            <button
                                type="submit"
                                className="lab4-btn"
                                disabled={kod.length !== 3}
                            >
                                Zatwierdź kod
                            </button>
                        </form>
                    </>
                ) : !stan.kartaZabrana ? (
                    <>
                        <p className="lab4-success">
                            ✓ ZAMEK ODBLOKOWANY
                        </p>

                        <div className="lab4-drawer-item">
                                <img
                                    src={PRZEDMIOTY.kartaArchiwisty.obraz}
                                    alt="Karta archiwisty EON"
                                    className="lab4-card-image"
                                    draggable={false}
                                />

                            <strong>Karta archiwisty</strong>

                            <p>
                                Karta umożliwiająca dostęp do głównego
                                terminala projektu EON.
                            </p>

                            <button
                                type="button"
                                className="lab4-btn"
                                onClick={() => {
                                    room.zabierzKarte()
                                    room.wrocDoPokoju()
                                }}
                            >
                                🎒 Zabierz kartę
                            </button>
                        </div>
                    </>
                ) : (
                    <p className="lab4-success">
                        Szuflada jest otwarta. Karta archiwisty została zabrana.
                    </p>
                )}
            </div>

            <Wroc room={room} />
        </>
    )
}

// Widok głównego terminala i raportów.
function WidokTerminal({ room }) {
    const { stan } = room

    return (
        <>
            <Tlo alt="Terminal głównego archiwum projektu EON" />

            <div className="lab4-zoom-surface lab4-terminal-view">
                <div className="lab4-zoom-heading">
                    <span>PROJEKT EON</span>
                    <strong>Archiwum raportów badawczych</strong>
                </div>

                {!stan.kartaUzyta ? (
                    <p className="lab4-instruction">
                        Terminal wymaga autoryzacji kartą archiwisty.
                    </p>
                ) : (
                    <>
                        <p className="lab4-instruction">
                            Przeglądaj raporty i odnajdź dokument
                            opisujący konsekwencje ostatniego eksperymentu.
                        </p>

                        <div className="lab4-reports">
                            {RAPORTY.map((raport) => (
                                <article
                                    key={raport.id}
                                    className={`lab4-report ${stan.raportOdczytany === raport.id
                                            ? 'is-selected'
                                            : ''
                                        }`}
                                >
                                    <span className="lab4-report-id">
                                        {raport.id}
                                    </span>

                                    <strong>{raport.tytul}</strong>

                                    <p>{raport.opis}</p>

                                    <button
                                        type="button"
                                        className="lab4-btn lab4-btn--small"
                                        onClick={() =>
                                            room.otworzNotatke(raport.notatka)
                                        }
                                    >
                                        Odczytaj dokument
                                    </button>

                                    <button
                                        type="button"
                                        className="lab4-btn lab4-btn--small"
                                        onClick={() =>
                                            room.sprawdzRaport(raport.id)
                                        }
                                    >
                                        Wybierz raport
                                    </button>
                                </article>
                            ))}
                        </div>

                        {stan.raportZweryfikowany && (
                            <p className="lab4-success">
                                ✓ Raport końcowy potwierdzony.
                                Odkryto prawdę o projekcie EON.
                            </p>
                        )}
                    </>
                )}
            </div>

            <Wroc room={room} />
        </>
    )
}

// Widok panelu procedury awaryjnej.
function WidokProcedury({ room }) {
    const { stan } = room

    return (
        <>
            <Tlo alt="Panel procedury awaryjnej przy wyjściu" />

            <div className="lab4-zoom-surface lab4-emergency-view">
                <div className="lab4-zoom-heading">
                    <span>PROCEDURA EON-01</span>
                    <strong>Awaryjne zabezpieczenie kompleksu</strong>
                </div>

                <p className="lab4-instruction">
                    Wykonaj trzy czynności zgodnie z kolejnością
                    zapisaną w raporcie końcowym.
                </p>

                <div className="lab4-procedure">
                    {PROCEDURA_AWARYJNA.map((czynnosć) => {
                        const wykonana =
                            stan.procedura.includes(czynnosć.symbol)

                        return (
                            <button
                                type="button"
                                key={czynnosć.id}
                                className={`lab4-procedure-step ${wykonana ? 'is-completed' : ''
                                    }`}
                                disabled={
                                    stan.proceduraZakonczona
                                }
                                onClick={() =>
                                    room.kliknijPrzyciskProcedury(
                                        czynnosć.symbol
                                    )
                                }
                            >
                                <span className="lab4-procedure-symbol">
                                    {czynnosć.symbol}
                                </span>

                                <strong>{czynnosć.nazwa}</strong>

                                <small>{czynnosć.opis}</small>

                                <span className="lab4-procedure-status">
                                    {wykonana ? '✓ WYKONANO' : 'OCZEKUJE'}
                                </span>
                            </button>
                        )
                    })}
                </div>

                <div className="lab4-procedure-progress">
                    Wykonano: {stan.procedura.length} / 3
                </div>

                {stan.proceduraZakonczona && (
                    <p className="lab4-success">
                        ✓ PROCEDURA ZAKOŃCZONA. ŚLUZA ODBLOKOWANA.
                    </p>
                )}
            </div>

            <Wroc room={room} />
        </>
    )
}

const WIDOKI = {
    pokoj: WidokPokoj,
    archiwum: WidokArchiwum,
    szuflada: WidokSzuflada,
    terminal: WidokTerminal,
    panelAwaryjny: WidokProcedury,
}

export function Room4Scene({ room, dnd }) {
    const Widok = WIDOKI[room.widok] ?? WidokPokoj

    return (
        <div
            className={`lab4-stage lab4-stage--${room.widok} ${dnd?.trwa ? 'is-dragging' : ''
                } ${room.wybrany ? 'is-aiming' : ''}`}
        >
            <Widok room={room} dnd={dnd} />
        </div>
    )
}