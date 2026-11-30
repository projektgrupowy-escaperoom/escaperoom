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
    zadania: 'Cele misji',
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
        id: 'kombinezon',
        tytul: 'Sprawdzono kieszenie kombinezonu',
        wykonane: (stan) => stan.kombinezonOtwarty,
    },
    {
        id: 'karta',
        tytul: 'Odnaleziono kartę dostępu',
        wykonane: (stan) => stan.kartaZabrana,
    },
    {
        id: 'szafka',
        tytul: 'Otworzono szafkę laboratoryjną',
        wykonane: (stan) => stan.szafkaOtwarta,
    },
    {
        id: 'notatka',
        tytul: 'Odnaleziono recepturę A-17',
        wykonane: (stan) => stan.notatkaZabrana,
    },
    {
        id: 'stabilizator',
        tytul: 'Zebrano stabilizator',
        wykonane: (stan) => stan.stabilizatorZabrany,
    },
    {
        id: 'stanowisko',
        tytul: 'Przygotowano stanowisko do mieszania',
        wykonane: (stan) => stan.stabilizatorUzyty,
    },
    {
        id: 'reakcje',
        tytul: 'Przygotowano preparat A-17',
        wykonane: (stan) => stan.mieszankaGotowa,
    },
    {
        id: 'reaktor',
        tytul: 'Uruchomiono reaktor',
        wykonane: (stan) => stan.reaktorUruchomiony,
    },
    {
        id: 'preparat',
        tytul: 'Umieszczono preparat w reaktorze',
        wykonane: (stan) => stan.preparatWReaktorze,
    },
    {
        id: 'drzwi',
        tytul: 'Odblokowano śluzę bezpieczeństwa',
        wykonane: (stan) => stan.drzwiOtwarte,
    },
]

function naglowekPanelu(panel, zamknij) {
    return (
        <div className="lab2-panel-head">
            <h2>{NAZWY_PANELI[panel] ?? 'Panel'}</h2>

            <button
                type="button"
                className="lab2-close"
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
        <div className="lab2-completed-missions">
            <div className="lab2-task-summary">
                <strong>
                    {wykonaneZadania.length} / {CELE_MISJI.length}
                </strong>
                <span>ukończonych celów misji</span>
            </div>

            {wykonaneZadania.length === 0 ? (
                <p className="lab2-muted">
                    Nie ukończono jeszcze żadnego celu.
                </p>
            ) : (
                <ul className="lab2-task-list">
                    {wykonaneZadania.map((zadanie) => (
                        <li key={zadanie.id} className="is-completed">
                            <span className="lab2-task-check">✓</span>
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



function Plecak({ room, dnd, otworzNotatke }) {
    const przedmioty = Array.isArray(room.plecak) ? room.plecak : []

    if (przedmioty.length === 0) {
        return (
            <p className="lab2-muted">
                Twój ekwipunek jest pusty. Poszukaj przydatnych przedmiotów w laboratorium.
            </p>
        )
    }

    return (
        <>
            <p className="lab2-muted">
                Kliknij przedmiot, aby go wybrać, albo przeciągnij go na obiekt sceny.
            </p>

            <ul className="lab2-bag">
                {przedmioty.map((element) => {
                    const przedmiot = normalizujPrzedmiot(element)
                    const id = przedmiot.id
                    const wybrany = room.wybrany === id

                    return (
                        <li key={id}>
                            <button
                                type="button"
                                className={`lab2-bag-item ${wybrany ? 'is-selected' : ''
                                    }`}
                                aria-pressed={id === 'notatka' ? undefined : wybrany}
                                title={
                                    id === 'notatka'
                                        ? 'Otwórz dokument: Protokół A-17'
                                        : `Wybierz: ${przedmiot.nazwa}`
                                }
                                {...(
                                    id !== 'notatka'
                                        ? (dnd?.propsPrzedmiotu?.(id) ?? {})
                                        : {}
                                )}
                                onClick={() => {
                                    if (id === 'notatka') {
                                        otworzNotatke('receptura')
                                    } else {
                                        room.dotknijPrzedmiotu?.(id)
                                    }
                                }}
                            >
                                <ItemIcon przedmiot={przedmiot} />
                                <span>{przedmiot.nazwa}</span>
                            </button>
                        </li>
                    )
                })}
            </ul>

            {room.wybrany && (
                <div className="lab2-selected-item">
                    <p>
                        Wybrano:{' '}
                        <strong>
                            {normalizujPrzedmiot(
                                przedmioty.find((item) =>
                                    normalizujPrzedmiot(item).id === room.wybrany
                                )
                            )?.nazwa ?? room.wybrany}
                        </strong>
                    </p>
                    <p className="lab2-muted">
                        Wskaż obiekt w scenie, na którym chcesz użyć przedmiotu.
                    </p>
                </div>
            )}
        </>
    )
}

function ListaNotatek({ room, otworzNotatke }) {
    const zebrane = Array.isArray(room.notatki) ? room.notatki : []

    const znalezione = Object.entries(NOTATKI).filter(([id]) =>
        zebrane.includes(id)
    )

    if (znalezione.length === 0) {
        return (
            <p className="lab2-muted">
                Nie masz jeszcze żadnych notatek. Sprawdź szafkę oraz panel sterowania.
            </p>
        )
    }

    return (
        <ul className="lab2-notes-list">
            {znalezione.map(([id, notatka]) => (
                <li key={id}>
                    <button
                        type="button"
                        onClick={() => otworzNotatke(id)}
                    >
                        <span>📄</span>
                        <span>{notatka.tytul}</span>
                        <span aria-hidden="true">→</span>
                    </button>
                </li>
            ))}
        </ul>
    )
}


function Podpowiedzi({ room, poziom, setPoziom }) {
    const etap = Math.max(1, Math.min(6, Number(room.etap) || 1))
    const wskazowki = pobierzPodpowiedzi(etap)

    const pokazane = wskazowki.slice(0, poziom)

    return (
        <>
            <h3>Cele misji</h3>

            <ListaZadan room={room} />

            <div style={{
                height: '1px',
                margin: '20px 0',
                background: 'rgba(125, 211, 252, 0.2)'
            }} />

            <h3>Podpowiedzi</h3>

            <p className="lab2-stage-label">
                Aktualny etap: {etap} / 6
            </p>

            <div className="lab2-progress">
                {Array.from({ length: 6 }, (_, index) => (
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
                <p className="lab2-muted">
                    Na tym etapie nie ma jeszcze dodatkowych podpowiedzi.
                </p>
            ) : (
                <>
                    <p className="lab2-muted">
                        Odkrywaj wskazówki stopniowo. Każda kolejna zdradza więcej szczegółów.
                    </p>

                    {pokazane.length > 0 && (
                        <ol className="lab2-hints">
                            {pokazane.map((wskazowka, index) => (
                                <li key={index}>
                                    {typeof wskazowka === 'string'
                                        ? wskazowka
                                        : wskazowka?.tekst ?? wskazowka?.tresc}
                                </li>
                            ))}
                        </ol>
                    )}

                    {poziom < wskazowki.length ? (
                        <button
                            type="button"
                            className="lab2-btn"
                            onClick={() => setPoziom((poprzedni) => poprzedni + 1)}
                        >
                            Pokaż podpowiedź {poziom + 1}
                        </button>
                    ) : (
                        <p className="lab2-muted">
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
        <div className="lab2-overlay" onClick={zamknij}>
            <div
                className={`lab2-modal lab2-note--${notatka.styl ?? 'papier'}`}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="lab2-close"
                    onClick={zamknij}
                    aria-label="Zamknij notatkę"
                >
                    ×
                </button>

                <p className="lab2-kicker">DOKUMENT LABORATORYJNY</p>
                <h2>{notatka.tytul}</h2>
                <p>{notatka.tresc}</p>

                <button
                    type="button"
                    className="lab2-btn"
                    onClick={zamknij}
                >
                    Zamknij notatkę
                </button>
            </div>
        </div>
    )
}

function Room2Hud({ room, dnd }) {
    const [aktywnyPanel, setAktywnyPanel] = useState(null)
    const [otwartaNotatka, setOtwartaNotatka] = useState(null)

    useEffect(() => {
        const id = room.otwartaNotatka

        setOtwartaNotatka(
            id ? NOTATKI[id] ?? null : null
        )
    }, [room.otwartaNotatka])

    const [poziomyPodpowiedzi, setPoziomyPodpowiedzi] = useState({})

    const poprzednieCele = useRef(new Set())
    const [noweOsiagniecie, setNoweOsiagniecie] = useState('')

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

    const plecak = Array.isArray(room.plecak) ? room.plecak : []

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
        'Rozejrzyj się po laboratorium i sprawdź dostępne obiekty.'

    return (
        <>
            <div className="lab2-topbar">
                <div className="lab2-title">
                    <strong>Laboratorium</strong>
                    <span>Pomieszczenie 2 · Sektor A-17</span>
                </div>

                <div className="lab2-tools">
                    {/* Podpowiedzi */}
                    <button
                        type="button"
                        className={`lab2-tool ${aktywnyPanel === 'podpowiedzi' ? 'is-active' : ''}`}
                        onClick={() => przelacz('podpowiedzi')}
                        title="Podpowiedzi"
                        aria-label="Otwórz podpowiedzi"
                    >
                        🔎
                    </button>

                    {/* Plecak */}
                    <button
                        type="button"
                        className={`lab2-tool ${aktywnyPanel === 'plecak' ? 'is-active' : ''}`}
                        onClick={() => przelacz('plecak')}
                        title="Ekwipunek"
                        aria-label="Otwórz plecak"
                    >
                        🎒
                        {plecak.length > 0 && (
                            <span className="lab2-badge">
                                {plecak.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {noweOsiagniecie && (
                <div className="lab2-achievement-toast" role="status">
                    <span className="lab2-achievement-check">✓</span>
                    <div>
                        <small>CEL UKOŃCZONY</small>
                        <strong>{noweOsiagniecie}</strong>
                    </div>
                </div>
            )}

            {aktywnyPanel && (
                <aside className="lab2-panel">
                    {naglowekPanelu(aktywnyPanel, () => setAktywnyPanel(null))}

                    {aktywnyPanel === 'plecak' && (
                        <Plecak
                            room={room}
                            dnd={dnd}
                            otworzNotatke={otworzNotatke}
                        />
                    )}

                    {aktywnyPanel === 'podpowiedzi' && (
                        <Podpowiedzi
                            room={room}
                            poziom={poziomyPodpowiedzi[room.etap] ?? 0}
                            setPoziom={(zmiana) => {
                                setPoziomyPodpowiedzi((poprzednie) => {
                                    const aktualny = poprzednie[room.etap] ?? 0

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

            <div className="lab2-message" role="status" aria-live="polite">
                <span className="lab2-message-icon">ℹ</span>
                <p>{komunikat}</p>
            </div>

            <NotatkaModal
                notatka={otwartaNotatka}
                zamknij={zamknijNotatke}
            />
        </>
    )
}
export default Room2Hud