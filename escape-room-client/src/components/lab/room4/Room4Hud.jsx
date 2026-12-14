import { useEffect, useRef, useState } from 'react'
import { ItemIcon } from '../room1/ImageWithFallback'

import {
    PRZEDMIOTY,
    NOTATKI,
    PODPOWIEDZI,
} from './data'

const NAZWY_PANELI = {
    plecak: 'Ekwipunek',
    podpowiedzi: 'Podpowiedzi',
}

function normalizujPrzedmiot(przedmiot) {
    if (typeof przedmiot === 'string') {
        return PRZEDMIOTY[przedmiot] ?? {
            id: przedmiot,
            nazwa: przedmiot,
            ikona: '📦',
        }
    }

    return przedmiot
}

function pobierzPodpowiedzi(etap) {
    const zestaw = PODPOWIEDZI?.[etap]

    if (Array.isArray(zestaw)) {
        return zestaw
    }

    if (Array.isArray(zestaw?.podpowiedzi)) {
        return zestaw.podpowiedzi
    }

    if (Array.isArray(zestaw?.wskazowki)) {
        return zestaw.wskazowki
    }

    return []
}

const CELE_MISJI = [
    {
        id: 'regeneracja',
        tytul: 'Odczytano teczkę – Regeneracja komórek',
        wykonane: (stan) =>
            stan.teczkiOdczytane.includes('regeneracja'),
    },
    {
        id: 'stabilizacja',
        tytul: 'Odczytano teczkę – Stabilizacja organizmu',
        wykonane: (stan) =>
            stan.teczkiOdczytane.includes('stabilizacja'),
    },
    {
        id: 'probaKoncowa',
        tytul: 'Odczytano teczkę – Próba końcowa',
        wykonane: (stan) =>
            stan.teczkiOdczytane.includes('probaKoncowa'),
    },
    {
        id: 'szuflada',
        tytul: 'Otworzono szufladę archiwalną',
        wykonane: (stan) => stan.szufladaOtwarta,
    },
    {
        id: 'karta',
        tytul: 'Zdobyto kartę archiwisty',
        wykonane: (stan) => stan.kartaZabrana,
    },
    {
        id: 'terminal',
        tytul: 'Uzyskano dostęp do terminala EON',
        wykonane: (stan) => stan.kartaUzyta,
    },
    {
        id: 'raport',
        tytul: 'Odkryto prawdę o eksperymencie EON',
        wykonane: (stan) => stan.raportZweryfikowany,
    },
    {
        id: 'procedura',
        tytul: 'Zakończono procedurę awaryjną',
        wykonane: (stan) => stan.proceduraZakonczona,
    },
    {
        id: 'wyjscie',
        tytul: 'Odblokowano wyjście z archiwum',
        wykonane: (stan) => stan.drzwiOtwarte,
    },
]

function naglowekPanelu(panel, zamknij) {
    return (
        <div className="lab4-panel-head">
            <h2>{NAZWY_PANELI[panel] ?? 'Panel'}</h2>

            <button
                type="button"
                className="lab4-close"
                onClick={zamknij}
                aria-label="Zamknij panel"
                title="Zamknij"
            >
                ×
            </button>
        </div>
    )
}

function ListaZadan({ room }) {
    const wykonaneZadania = CELE_MISJI.filter(
        (zadanie) => zadanie.wykonane(room.stan)
    )

    return (
        <div className="lab4-completed-missions">
            <div className="lab4-task-summary">
                <strong>
                    {wykonaneZadania.length} / {CELE_MISJI.length}
                </strong>
                <span>ukończonych celów misji</span>
            </div>

            {wykonaneZadania.length === 0 ? (
                <p className="lab4-muted">
                    Nie ukończono jeszcze żadnego celu.
                </p>
            ) : (
                <ul className="lab4-task-list">
                    {wykonaneZadania.map((zadanie) => (
                        <li key={zadanie.id} className="is-completed">
                            <span className="lab4-task-check">✓</span>

                            <div>
                                <strong>{zadanie.tytul}</strong>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

function Plecak({ room, dnd }) {
    const przedmioty = Array.isArray(room.plecak)
        ? room.plecak
        : []

    if (przedmioty.length === 0) {
        return (
            <p className="lab4-muted">
                Twój ekwipunek jest pusty. Przeszukaj archiwum
                i znajdź przydatne przedmioty.
            </p>
        )
    }

    return (
        <>
            <p className="lab4-muted">
                Kliknij przedmiot, aby go wybrać, albo przeciągnij
                go na obiekt sceny.
            </p>

            <ul className="lab4-bag">
                {przedmioty.map((element) => {
                    const przedmiot = normalizujPrzedmiot(element)
                    const id = przedmiot.id
                    const wybrany = room.wybrany === id

                    return (
                        <li key={id}>
                            <button
                                type="button"
                                className={`lab4-bag-item ${wybrany ? 'is-selected' : ''
                                    }`}
                                aria-pressed={wybrany}
                                title={`Wybierz: ${przedmiot.nazwa}`}
                                {...(dnd?.propsPrzedmiotu?.(id) ?? {})}
                                onClick={() =>
                                    room.dotknijPrzedmiotu?.(id)
                                }
                            >
                                <ItemIcon przedmiot={przedmiot} />
                                <span>{przedmiot.nazwa}</span>
                            </button>
                        </li>
                    )
                })}
            </ul>

            {room.wybrany && (
                <div className="lab4-selected-item">
                    <p>
                        Wybrano:{' '}
                        <strong>
                            {normalizujPrzedmiot(
                                przedmioty.find((item) =>
                                    normalizujPrzedmiot(item).id ===
                                    room.wybrany
                                )
                            )?.nazwa ?? room.wybrany}
                        </strong>
                    </p>

                    <p className="lab4-muted">
                        Wskaż obiekt w scenie, na którym chcesz
                        użyć przedmiotu.
                    </p>
                </div>
            )}
        </>
    )
}

function Podpowiedzi({ room, poziom, setPoziom }) {
    const etap = Math.max(
        1,
        Math.min(4, Number(room.etap) || 1)
    )

    const wskazowki = pobierzPodpowiedzi(etap)
    const pokazane = wskazowki.slice(0, poziom)

    return (
        <>
            <h3>Cele misji</h3>

            <ListaZadan room={room} />

            <div
                style={{
                    height: '1px',
                    margin: '20px 0',
                    background: 'rgba(125, 211, 252, 0.2)',
                }}
            />

            <h3>Podpowiedzi</h3>

            <p className="lab4-stage-label">
                Aktualny etap: {etap} / 4
            </p>

            <div className="lab4-progress">
                {Array.from({ length: 4 }, (_, index) => (
                    <span
                        key={index}
                        className={
                            index + 1 < etap
                                ? 'done'
                                : index + 1 === etap
                                    ? 'now'
                                    : ''
                        }
                    />
                ))}
            </div>

            {wskazowki.length === 0 ? (
                <p className="lab4-muted">
                    Na tym etapie nie ma jeszcze dodatkowych podpowiedzi.
                </p>
            ) : (
                <>
                    <p className="lab4-muted">
                        Odkrywaj wskazówki stopniowo. Każda kolejna
                        zdradza więcej szczegółów.
                    </p>

                    {pokazane.length > 0 && (
                        <ol className="lab4-hints">
                            {pokazane.map((wskazowka, index) => (
                                <li key={index}>
                                    {typeof wskazowka === 'string'
                                        ? wskazowka
                                        : wskazowka?.tekst ??
                                        wskazowka?.tresc}
                                </li>
                            ))}
                        </ol>
                    )}

                    {poziom < wskazowki.length ? (
                        <button
                            type="button"
                            className="lab4-btn"
                            onClick={() =>
                                setPoziom((poprzedni) => poprzedni + 1)
                            }
                        >
                            Pokaż podpowiedź {poziom + 1}
                        </button>
                    ) : (
                        <p className="lab4-muted">
                            Wyświetlono wszystkie podpowiedzi dla tego etapu.
                        </p>
                    )}
                </>
            )}
        </>
    )
}

function NotatkaModal({ notatka, zamknij }) {
    if (!notatka) return null

    return (
        <div className="lab4-overlay" onClick={zamknij}>
            <div
                className={`lab4-modal lab4-note--${notatka.styl ?? 'papier'}`}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="lab4-close"
                    onClick={zamknij}
                    aria-label="Zamknij dokument"
                >
                    ×
                </button>

                <p className="lab4-kicker">
                    DOKUMENT ARCHIWALNY · PROJEKT EON
                </p>

                <h2>{notatka.tytul}</h2>

                <p className="lab4-note-content">
                    {notatka.tresc}
                </p>

                <button
                    type="button"
                    className="lab4-btn"
                    onClick={zamknij}
                >
                    Zamknij dokument
                </button>
            </div>
        </div>
    )
}

function Room4Hud({ room, dnd }) {
    const [aktywnyPanel, setAktywnyPanel] = useState(null)
    const [otwartaNotatka, setOtwartaNotatka] = useState(null)

    const [poziomyPodpowiedzi, setPoziomyPodpowiedzi] = useState({})

    const poprzednieCele = useRef(new Set())
    const [noweOsiagniecie, setNoweOsiagniecie] = useState('')

    useEffect(() => {
        const id = room.otwartaNotatka

        setOtwartaNotatka(
            id ? NOTATKI[id] ?? null : null
        )
    }, [room.otwartaNotatka])

    useEffect(() => {
        const aktualne = CELE_MISJI.filter(
            (cel) => cel.wykonane(room.stan)
        )

        const nowe = aktualne.filter(
            (cel) => !poprzednieCele.current.has(cel.id)
        )

        if (nowe.length > 0) {
            setNoweOsiagniecie(nowe[0].tytul)
        }

        poprzednieCele.current = new Set(
            aktualne.map((cel) => cel.id)
        )
    }, [room.stan])

    useEffect(() => {
        if (!noweOsiagniecie) return

        const timeout = window.setTimeout(
            () => setNoweOsiagniecie(''),
            3500
        )

        return () => window.clearTimeout(timeout)
    }, [noweOsiagniecie])

    const plecak = Array.isArray(room.plecak)
        ? room.plecak
        : []

    const przelacz = (panel) => {
        setAktywnyPanel((poprzedni) =>
            poprzedni === panel ? null : panel
        )
    }

    const otworzNotatke = (id) => {
        const notatka = NOTATKI[id]

        if (!notatka) return

        setOtwartaNotatka(notatka)
        room.otworzNotatke?.(id)
    }

    const zamknijNotatke = () => {
        setOtwartaNotatka(null)
        room.zamknijNotatke?.()
    }

    const komunikat =
        room.komunikat ??
        room.wiadomosc ??
        room.tekstKomunikatu ??
        'Rozejrzyj się po archiwum i sprawdź dostępne obiekty.'

    return (
        <>
            <div className="lab4-topbar">
                <div className="lab4-title">
                    <strong>Laboratorium</strong>
                    <span>Pomieszczenie 4 · Tajne Archiwum EON</span>
                </div>

                <div className="lab4-tools">
                    <button
                        type="button"
                        className={`lab4-tool ${aktywnyPanel === 'podpowiedzi'
                                ? 'is-active'
                                : ''
                            }`}
                        onClick={() => przelacz('podpowiedzi')}
                        title="Podpowiedzi i cele misji"
                        aria-label="Otwórz podpowiedzi"
                    >
                        🔎
                    </button>

                    <button
                        type="button"
                        className={`lab4-tool ${aktywnyPanel === 'plecak'
                                ? 'is-active'
                                : ''
                            }`}
                        onClick={() => przelacz('plecak')}
                        title="Ekwipunek"
                        aria-label="Otwórz plecak"
                    >
                        🎒

                        {plecak.length > 0 && (
                            <span className="lab4-badge">
                                {plecak.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {noweOsiagniecie && (
                <div className="lab4-achievement-toast" role="status">
                    <span className="lab4-achievement-check">✓</span>

                    <div>
                        <small>CEL UKOŃCZONY</small>
                        <strong>{noweOsiagniecie}</strong>
                    </div>
                </div>
            )}

            {aktywnyPanel && (
                <aside className="lab4-panel">
                    {naglowekPanelu(
                        aktywnyPanel,
                        () => setAktywnyPanel(null)
                    )}

                    {aktywnyPanel === 'plecak' && (
                        <Plecak
                            room={room}
                            dnd={dnd}
                        />
                    )}

                    {aktywnyPanel === 'podpowiedzi' && (
                        <Podpowiedzi
                            room={room}
                            poziom={
                                poziomyPodpowiedzi[room.etap] ?? 0
                            }
                            setPoziom={(zmiana) => {
                                setPoziomyPodpowiedzi((poprzednie) => {
                                    const aktualny =
                                        poprzednie[room.etap] ?? 0

                                    return {
                                        ...poprzednie,
                                        [room.etap]:
                                            typeof zmiana === 'function'
                                                ? zmiana(aktualny)
                                                : zmiana,
                                    }
                                })
                            }}
                        />
                    )}
                </aside>
            )}

            <div
                className="lab4-message"
                role="status"
                aria-live="polite"
            >
                <span className="lab4-message-icon">ℹ</span>
                <p>{komunikat}</p>
            </div>

            <NotatkaModal
                notatka={otwartaNotatka}
                zamknij={zamknijNotatke}
            />
        </>
    )
}

export default Room4Hud