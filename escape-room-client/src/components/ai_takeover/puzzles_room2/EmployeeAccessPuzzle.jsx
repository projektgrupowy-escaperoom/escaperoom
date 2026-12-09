
import { useState } from 'react'
import './employeeAccessPuzzle.css'

const INITIAL_PERMISSIONS = {
    elevators: 0,
    accessControl: 0,
    power: 0,
    network: 0
}

const PERMISSION_LABELS = {
    elevators: 'WINDY',
    accessControl: 'KONTROLA DOSTĘPU',
    power: 'ZASILANIE',
    network: 'SIEĆ'
}

export default function EmployeeAccessPuzzle({
    onAccessRestored,
    onClose,
    accessAlreadyRestored = false
}) {
    const [screen, setScreen] = useState(
        accessAlreadyRestored ? 'success' : 'login'
    )

    const [employeeId, setEmployeeId] = useState('')
    const [password, setPassword] = useState('')
    const [loginError, setLoginError] = useState('')

    const [permissions, setPermissions] = useState(INITIAL_PERMISSIONS)
    const [configurationError, setConfigurationError] = useState('')

    function login() {
        if (employeeId.trim() !== '0472' || password !== 'ZOFIA0472') {
            setLoginError('NIEPRAWIDŁOWY IDENTYFIKATOR PRACOWNIKA LUB HASŁO')
            return
        }

        setLoginError('')
        setScreen('profile')
    }

    function changePermission(permission, amount) {
        setPermissions((current) => ({
            ...current,
            [permission]: Math.min(
                2,
                Math.max(0, current[permission] + amount)
            )
        }))

        setConfigurationError('')
    }

    function restoreAccess() {
        const { elevators, accessControl, power, network } = permissions
        const total = elevators + accessControl + power + network

        const validConfiguration =
            total === 5 &&
            elevators > accessControl &&
            power === network &&
            elevators >= accessControl &&
            elevators >= power &&
            elevators >= network

        if (!validConfiguration) {
            setConfigurationError(
                'NIEPRAWIDŁOWA KONFIGURACJA. SPRAWDŹ WSZYSTKIE UPRAWNIENIA.'
            )
            return
        }

        setConfigurationError('')
        setScreen('success')
        onAccessRestored()
    }

    const totalPermissions = Object.values(permissions).reduce(
        (sum, value) => sum + value,
        0
    )

    return (
        <div className="employee-access-overlay" onClick={onClose}>
            <div
                className="employee-access-window"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="employee-access-close"
                    onClick={onClose}
                >
                    ×
                </button>

                <p className="employee-access-label">
                    SIEĆ KORPORACYJNA ARGUS
                </p>

                {screen === 'login' && (
                    <>
                        <h2>LOGOWANIE PRACOWNIKA</h2>

                        <p className="employee-access-description">
                            Wprowadź dane pracownika, aby uzyskać dostęp do systemu.
                        </p>

                        <label className="employee-access-input-label">
                            IDENTYFIKATOR PRACOWNIKA
                        </label>

                        <input
                            type="text"
                            className="employee-access-input"
                            value={employeeId}
                            onChange={(event) => {
                                setEmployeeId(event.target.value)
                                setLoginError('')
                            }}
                            placeholder="Wprowadź identyfikator..."
                            autoComplete="off"
                        />

                        <label className="employee-access-input-label">
                            HASŁO
                        </label>

                        <input
                            type="password"
                            className="employee-access-input"
                            value={password}
                            onChange={(event) => {
                                setPassword(event.target.value)
                                setLoginError('')
                            }}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') login()
                            }}
                            placeholder="Wprowadź hasło..."
                        />

                        {loginError && (
                            <p className="employee-access-error">
                                {loginError}
                            </p>
                        )}

                        <button
                            type="button"
                            className="employee-access-button"
                            onClick={login}
                        >
                            ZALOGUJ SIĘ
                        </button>
                    </>
                )}

                {screen === 'profile' && (
                    <>
                        <h2>PROFIL PRACOWNIKA</h2>

                        <div className="employee-access-profile">
                            <div>
                                <span>IMIĘ I NAZWISKO</span>
                                <strong>Zofia Kowalska</strong>
                            </div>

                            <div>
                                <span>IDENTYFIKATOR PRACOWNIKA</span>
                                <strong>0472</strong>
                            </div>

                            <div>
                                <span>DZIAŁ</span>
                                <strong>Administracja systemami</strong>
                            </div>

                            <div>
                                <span>STATUS KONTA</span>
                                <strong className="employee-status-revoked">
                                    ZABLOKOWANE
                                </strong>
                            </div>
                        </div>

                        <h3 className="employee-access-section-title">
                            PROCEDURA ODZYSKIWANIA DOSTĘPU
                        </h3>

                        <div className="employee-access-instructions">
                            <p>
                                Przywróć uprawnienia pracownika zgodnie z poniższymi zasadami:
                            </p>

                            <ol>
                                <li>Suma wszystkich poziomów uprawnień musi wynosić 5.</li>
                                <li>Poziom uprawnień do WIND musi być wyższy niż poziom KONTROLI DOSTĘPU.</li>
                                <li>Poziomy ZASILANIA i SIECI muszą być identyczne.</li>
                                <li>Poziom uprawnień do WIND musi być najwyższy.</li>
                            </ol>

                            <p className="employee-access-level-info">
                                0 - BRAK DOSTĘPU | 1 - PODSTAWOWY | 2 - ADMINISTRACYJNY
                            </p>
                        </div>

                        <h3 className="employee-access-section-title">
                            KONFIGURACJA UPRAWNIEŃ
                        </h3>

                        <div className="employee-access-permissions">
                            {Object.entries(permissions).map(([key, value]) => (
                                <div className="employee-access-permission" key={key}>
                                    <strong>{PERMISSION_LABELS[key]}</strong>

                                    <div className="employee-permission-controls">
                                        <button
                                            type="button"
                                            onClick={() => changePermission(key, -1)}
                                            disabled={value === 0}
                                        >
                                            -
                                        </button>

                                        <span>{value}</span>

                                        <button
                                            type="button"
                                            onClick={() => changePermission(key, 1)}
                                            disabled={value === 2}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="employee-access-total">
                            <span>ŁĄCZNY POZIOM UPRAWNIEŃ</span>
                            <strong>{totalPermissions} / 8</strong>
                        </div>

                        {configurationError && (
                            <p className="employee-access-error">
                                {configurationError}
                            </p>
                        )}

                        <button
                            type="button"
                            className="employee-access-button"
                            onClick={restoreAccess}
                        >
                            PRZYWRÓĆ DOSTĘP
                        </button>
                    </>
                )}

                {screen === 'success' && (
                    <>
                        <h2 className="employee-access-success-title">
                            DOSTĘP PRZYWRÓCONY
                        </h2>

                        <div className="employee-access-success">
                            <p>STATUS KONTA: AKTYWNE</p>
                            <p>DOSTĘP DO WIND: PRZYZNANY</p>
                            <p>KONTROLA DOSTĘPU: PRZYZNANA</p>
                            <p>ZASILANIE: PRZYZNANE</p>
                            <p>SIEĆ: PRZYZNANA</p>
                        </div>

                        <p className="employee-access-success-message">
                            Uprawnienia pracownika zostały pomyślnie przywrócone.
                        </p>

                        <button
                            type="button"
                            className="employee-access-button"
                            onClick={onClose}
                        >
                            ZAMKNIJ TERMINAL
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}
