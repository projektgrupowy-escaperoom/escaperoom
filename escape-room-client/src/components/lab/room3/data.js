
export const OBWODY = [
    { id: 'A', nazwa: 'Monitoring', moc: 3 },
    { id: 'B', nazwa: 'Oświetlenie pomocnicze', moc: 2 },
    { id: 'C', nazwa: 'Reaktor rezerwowy', moc: 4 },
    { id: 'D', nazwa: 'Chłodzenie serwerów', moc: 2 },
    { id: 'E', nazwa: 'Izolacja bezpieczeństwa', moc: 3 },
    { id: 'F', nazwa: 'Sterownik awaryjny', moc: 1 }
]

export const LIMIT_MOCY = 9

export const PODPOWIEDZI_ZASILANIE = [
    'Nie wszystkie urządzenia są potrzebne do przywrócenia dostępu. Sprawdź, co musi działać, aby odczytać nagrania z kamer.',
    'Monitoring wymaga sprawnego chłodzenia i sterownika awaryjnego. Zwróć uwagę na liczbę aktywnych obwodów oraz dokładny pobór mocy.',
    'Włącz obwody A, D i F. Ich łączny pobór wynosi 6 jednostek. Potrzebujesz jeszcze jednego obwodu zużywającego dokładnie 3 jednostki.'
]

export const PODPOWIEDZI_MONITORING = [
    'Porównaj znaczniki czasu na nagraniach z dziennikiem zdarzeń.',
    'Zwróć uwagę na kolejność wejścia do sektora, pracy w laboratorium, dostępu do serwerowni i wizyty w magazynie.',
    'Najwcześniejsze zdarzenie zarejestrowano na korytarzu, następnie w laboratorium chemicznym.'
]

export const KAMERY = ['A', 'B', 'C', 'D']

export const POPRAWNA_KOLEJNOSC_KAMER = ['A', 'B', 'C', 'D']
