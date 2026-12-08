
import { useState } from 'react'
import lab3Terminal from './lab3-terminal.png'

const POZYCJE_PTASZKOW = ['29.3%', '36.8%', '44.3%', '51.8%']

export default function Room3Terminal({
    onClose,
    onConnectUsb,
    onAuthorize,
    zasilanieGotowe = false,
    monitoringGotowy = false,
    wentylacjaGotowa = false,
    maUsb = false,
    usbPodlaczone = false,
    terminalGotowy = false
}) {
    const [informacja, setInformacja] = useState('')

    const statusy = [
        {
            nazwa: 'Zasilanie',
            gotowe: zasilanieGotowe
        },
        {
            nazwa: 'Monitoring',
            gotowe: monitoringGotowy
        },
        {
            nazwa: 'USB',
            gotowe: usbPodlaczone
        },
        {
            nazwa: 'Dekontaminacja',
            gotowe: wentylacjaGotowa
        }
    ]

    function podlaczUsb() {
        const wynik = onConnectUsb?.()

        setInformacja(
            wynik || 'Nie udało się podłączyć USB.'
        )
    }

    function autoryzuj() {
        const wynik = onAuthorize?.()

        setInformacja(
            wynik || 'Nie udało się autoryzować dostępu.'
        )
    }

    return (
        <div className="lab3-overlay">
            <section
                className="lab3-puzzle lab3-terminal-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Terminal bezpieczeństwa"
            >
                <div className="lab3-terminal-board">

                    <img
                        src={lab3Terminal}
                        alt="Terminal bezpieczeństwa"
                        className="lab3-terminal-image"
                    />

                    {}
                    {statusy.map((status, indeks) => (
                        <span
                            key={status.nazwa}
                            style={{
                                position: 'absolute',
                                zIndex: 50,
                                left: '60.4%',
                                top: POZYCJE_PTASZKOW[indeks],
                                width: '3.3%',
                                height: '4.9%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#62ff9c',
                                fontSize: 'clamp(16px, 2.8vw, 38px)',
                                fontWeight: 900,
                                lineHeight: 1,
                                textShadow: '0 0 10px #22c55e',
                                pointerEvents: 'none'
                            }}
                        >
                            {status.gotowe ? '✓' : ''}
                        </span>
                    ))}

                    {}
                    <button
                        type="button"
                        className="lab3-terminal-hotspot lab3-terminal-hotspot--usb"
                        onClick={podlaczUsb}
                        disabled={usbPodlaczone || terminalGotowy}
                        aria-label="Podłącz USB"
                        title="Podłącz USB"
                    />

                    {}
                    <button
                        type="button"
                        className="lab3-terminal-hotspot lab3-terminal-hotspot--authorize"
                        onClick={autoryzuj}
                        disabled={terminalGotowy}
                        aria-label="Autoryzuj dostęp"
                        title="Autoryzuj dostęp"
                    />

                    {}
                    <div
                        role="status"
                        aria-live="polite"
                        style={{
                            position: 'absolute',
                            zIndex: 30,
                            left: '67.5%',
                            top: '29%',
                            width: '17.5%',
                            height: '29%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            gap: '5px',
                            padding: '6px',
                            boxSizing: 'border-box',
                            overflowY: 'auto',
                            color: '#d7f7ff',
                            textAlign: 'left',
                            fontSize: 'clamp(9px, 1vw, 14px)',
                            background: '#061724'
                        }}
                    >
                        <strong
                            style={{
                                color: '#67e8f9',
                                marginBottom: '5px'
                            }}
                        >
                            STATUS SYSTEMÓW
                        </strong>

                        {statusy.map((status) => (
                            <div
                                key={status.nazwa}
                                style={{
                                    color: status.gotowe
                                        ? '#62ff9c'
                                        : '#fda4af'
                                }}
                            >
                                {status.gotowe ? '✓' : '○'}
                                {' '}
                                {status.nazwa}
                            </div>
                        ))}

                        <div
                            style={{
                                marginTop: '5px',
                                color: '#c4e6f2',
                                fontSize: '0.85em'
                            }}
                        >
                            {terminalGotowy
                                ? 'SEKTOR 04 ODBLOKOWANY'
                                : informacja ||
                                (maUsb
                                    ? 'Nośnik USB jest dostępny.'
                                    : 'Oczekiwanie na nośnik USB.')}
                        </div>
                    </div>

                    {}
                    {terminalGotowy && (
                        <div className="lab3-terminal-success-label">
                            ✓ SEKTOR 04 ODBLOKOWANY
                        </div>
                    )}

                    {}
                    <button
                        type="button"
                        className="lab3-terminal-close"
                        onClick={onClose}
                        aria-label="Wróć do pokoju"
                        title="Wróć do pokoju"
                    >
                        ✕
                    </button>

                </div>
            </section>
        </div>
    )
}
