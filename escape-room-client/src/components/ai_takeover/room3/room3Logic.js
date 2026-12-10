// Pokój 3 (AI Takeover) -> sprawdzanie rozwiązań zagadek.
// Cała walidacja jest w jednym miejscu, aby później łatwo zastąpić ją wywołaniami backendu w C#
// (np. POST /api/rooms/ai-takeover/3/terminal) i usunąć rozwiązania z kodu klienta.
import { BREAKERS } from './data'

const SOLUTION = {
    terminalCode: '7316',
    terminalModes: { bufferOverride: true, errorFilter: true, coreRestart: false, emergencyMode: false },
    cabinetCode: '5824',
    wirePairs: { white: 'orange', green: 'purple', blue: 'yellow', red: 'gray' },
    targetVolts: 24,
    forbiddenBreakers: ['sec']
}

export function sumVolts(breakers) {
    return BREAKERS.reduce((sum, breaker) => sum + (breakers[breaker.id] ? breaker.volts : 0), 0)
}

export function validateTerminal(code, modes) {
    const modesCorrect = Object.entries(SOLUTION.terminalModes).every(
        ([modeId, expected]) => Boolean(modes[modeId]) === expected
    )
    return code === SOLUTION.terminalCode && modesCorrect
}

export function validateCabinet(code) {
    return code === SOLUTION.cabinetCode
}

export function validatePowerPanel({ moduleInstalled, wires, breakers }) {
    const wiresCorrect = Object.entries(SOLUTION.wirePairs).every(
        ([leftId, rightId]) => wires[leftId] === rightId
    )
    const forbiddenOff = SOLUTION.forbiddenBreakers.every((id) => !breakers[id])

    return moduleInstalled && wiresCorrect && forbiddenOff && sumVolts(breakers) === SOLUTION.targetVolts
}
