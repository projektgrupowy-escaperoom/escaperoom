// Pokój 3 (AI Takeover) -> piętro techniczne przed główną serwerownią: teksty, przedmioty, hotspoty i dane zagadek

const IMG = '/images/ai_takeover/room3'

export const IMAGES = {
    background: `${IMG}/bg_room3.png`,
    console: `${IMG}/console_closeup.png`,
    powerPanel: `${IMG}/power_panel.png`,
    cartridge: `${IMG}/optic_cartridge.jpg`,
    relay: `${IMG}/relay_module.jpg`,
    keycard: `${IMG}/master_keycard.jpg`
}

// ---------- Przedmioty ----------

export const ITEMS = {
    cartridge: {
        id: 'cartridge',
        name: 'Kartridż diagnostyczny',
        image: IMAGES.cartridge,
        label: 'NOŚNIK SERWISOWY',
        description:
            'Wzmocniony nośnik z oznaczeniem DIAGNOSTIC CARTRIDGE // MOD RX-42. Pasuje do gniazda ACCESS CARTRIDGE w terminalu diagnostycznym.'
    },
    relay: {
        id: 'relay',
        name: 'Moduł przekaźnikowy',
        image: IMAGES.relay,
        label: 'CZĘŚĆ ZAMIENNA',
        description:
            'Przemysłowy przekaźnik do gniazda RELAY MODULE (SLOT B) w panelu zasilania śluzy.',
        detailsTitle: 'Nadruk na obudowie',
        details: [
            'RLY-IND 24V · 2P',
            'Cewka pracuje wyłącznie przy napięciu znamionowym. Wyższe napięcie ją spali, niższe nie zwolni rygla.'
        ]
    },
    keycard: {
        id: 'keycard',
        name: 'Karta dostępu do serwerowni',
        image: IMAGES.keycard,
        label: 'KARTA DOSTĘPU',
        description:
            'Karta z nadrukiem SERVER FLOOR - BUFFER. Otwiera czytnik PRESENT CREDENTIAL na panelu zasilania śluzy.',
        detailsTitle: 'Odwrocie karty - procedura zasilania śluzy SR-1',
        details: [
            'Napięcie na magistrali śluzy musi być równe napięciu znamionowemu modułu przekaźnikowego.',
            'Obwód CB-3 SEC zasila czujniki rdzenia AI i musi pozostać odcięty.',
            'Przewód biały łączy się z barwą, która powstaje ze zmieszania czerwieni i żółci.',
            'Przewód czerwony łączy się z barwą pozbawioną koloru.',
            'Przewód niebieski łączy się z barwą tabliczek ostrzegawczych na piętrze.',
            'Przewód zielony trafia do jedynego pozostałego zakończenia.'
        ]
    }
}

// ---------- Komunikaty (treść zgodna ze specyfikacją pokoju) ----------

export const MESSAGES = {
    start:
        'Wkraczasz na piętro techniczne tuż przed główną serwerownią. Za pancerną śluzą czuwa rdzeń AI - musisz odblokować dostęp i ustabilizować zasilanie przejścia.',
    cartridgeFound: 'Znaleziono kartridż diagnostyczny. Dodano do ekwipunku.',
    shelfEmpty: 'W tym miejscu nic więcej nie ma.',
    journal:
        'Dziennik inżyniera - notatki z piętra technicznego: Pierwsza cyfra autoryzacji to wynik dzielenia 21 przez 3 z raportu obciążenia bufora. Druga cyfra to liczba aktywnych sekcji chłodzenia w wykazie: A, B oraz C. Trzecia cyfra to różnica między rewizją sterownika 09 a liczbą kanałów 08. Czwarta cyfra to ostatnia cyfra sumy 12 oraz 4 z dziennika testów. W zestawieniu piętra odnotowano: 5 szafek z kontrolką ostrzegawczą, 8 portów na tablicy krosowej, 2 fazy zasilania śluzy oraz poziom blokady oznaczony jako 4 - ułóż te wartości w kolejności od ostrzeżeń przez porty i fazy aż po poziom blokady.',
    terminalNoCartridge:
        'Konsola odmawia dostępu - brak wymaganego nośnika.',
    terminalSuccess:
        'Autoryzacja diagnostyczna zakończona. Odblokowano zamek szafki zabezpieczeń oraz magistralę panelu śluzy.',
    terminalError:
        'Autoryzacja odrzucona - dane lub parametry diagnostyczne są niepoprawne.',
    terminalDone:
        'Diagnostyka jest już autoryzowana. Szafka zabezpieczeń i magistrala panelu śluzy są odblokowane.',
    cabinetLocked:
        'Zamek szafki pozostaje zablokowany przez system AI.',
    cabinetSuccess:
        'Szafka zabezpieczeń otwarta. Zabierasz moduł przekaźnikowy oraz kartę dostępu do serwerowni.',
    cabinetError:
        'Zamek nie zareagował - podany kod jest nieprawidłowy.',
    cabinetEmpty: 'Szafka zabezpieczeń jest otwarta i pusta.',
    panelLocked:
        'Panel zasilania nie odpowiada - brak pełnej autoryzacji lub wymaganych elementów.',
    panelSuccess:
        'Zasilanie śluzy ustabilizowane na wymaganym poziomie. Rygiel śluzy do serwerowni zwolniony.',
    panelError:
        'Układ nie osiągnął stabilności - sprawdź połączenia oraz stan modułów.',
    panelDone: 'Zasilanie śluzy jest stabilne. Rygiel śluzy pozostaje zwolniony.',
    doorLocked:
        'Śluza pozostaje zamknięta.',
    doorOpen:
        'Śluza odblokowana - przejście przed główną serwerownią jest wolne.',
    wrongItem: 'Tego przedmiotu nie da się tu użyć.'
}

// Panel podpowiedzi: 4 podpowiedzi odsłaniane po kolei, niezależnie od postępu
export const HINTS = [
    'Przeszukaj otoczenie pod kątem nośnika danych i przeanalizuj wpisy w dzienniku inżyniera.',
    'Połącz informacje z dziennika z oznaczeniami widocznymi na piętrze, aby odblokować kolejne zabezpieczenie.',
    'Zwróć uwagę na moduł, kartę dostępu oraz zależności między przewodami i przełącznikami na panelu.',
    'Gdy wszystkie układy zostaną ustabilizowane, sprawdź stan śluzy.'
]

// ---------- Hotspoty na bg_room3.png (procenty względem sceny) ----------

export const HOTSPOTS = [
    { id: 'journal', title: 'Dziennik inżyniera piętra', tooltip: 'below', style: { left: '2.5%', top: '4.5%', width: '23.5%', height: '44%' } },
    { id: 'shelf', title: 'Regał techniczny', style: { left: '0.5%', top: '50%', width: '23.5%', height: '48%' } },
    { id: 'cabinet', title: 'Szafka zabezpieczeń', style: { left: '26.5%', top: '21%', width: '11.8%', height: '55%' } },
    { id: 'panel', title: 'Panel zasilania śluzy', style: { left: '38.3%', top: '21%', width: '14.5%', height: '25.5%' } },
    { id: 'terminal', title: 'Terminal diagnostyczny', style: { left: '50.5%', top: '47%', width: '17.5%', height: '19%' } },
    { id: 'door', title: 'Śluza do serwerowni', style: { left: '70.5%', top: '14%', width: '25%', height: '62%' } }
]

// ---------- Terminal diagnostyczny ----------

export const TERMINAL_MODES = [
    { id: 'bufferOverride', label: 'NADPISANIE BUFORA', description: 'Wymusza zapis wartości autoryzacji w buforze śluzy.' },
    { id: 'errorFilter', label: 'FILTR BŁĘDÓW', description: 'Wycisza powtarzające się alarmy integralności rdzenia.' },
    { id: 'coreRestart', label: 'RESTART RDZENIA AI', description: 'Ponownie uruchamia rdzeń AI po zakończeniu diagnostyki.' },
    { id: 'emergencyMode', label: 'TRYB AWARYJNY ŚLUZY', description: 'Przełącza śluzę na zasilanie rezerwowe.' }
]

export const TERMINAL_DIAGNOSTICS = [
    { name: 'Podsystem zasilania', status: 'OK' },
    { name: 'Łącze sieciowe', status: 'OK' },
    { name: 'Chłodzenie (sekcje A, B, C)', status: 'OK' },
    { name: 'Macierz dyskowa', status: 'OK' },
    { name: 'Integralność rdzenia', status: 'BŁĄD 0xE7A3', error: true }
]

export const TERMINAL_LOGS = [
    '[14:25:52] 0xC12F - błąd sumy kontrolnej integralności.',
    '[14:27:16] 0xE7A3 - nieautoryzowana próba dostępu (poziom: wysoki).',
    '[14:29:40] BUFOR ŚLUZY - oczekiwanie na 4-cyfrowy kod autoryzacji (wartości w dzienniku inżyniera piętra).',
    '[14:31:02] PROCEDURA OD-7142 - kod zostanie przyjęty tylko przy aktywnym nadpisaniu bufora. Alarmy integralności zagłuszają kanał autoryzacji - odfiltruj je.',
    '[14:31:05] OSTRZEŻENIE - restart rdzenia AI lub tryb awaryjny śluzy przerywa procedurę autoryzacji.'
]

// ---------- Szafka zabezpieczeń ----------

// Podpisy pod polami zamka - kolejność cyfr kodu
export const CABINET_DIGIT_LABELS = ['OSTRZ.', 'PORTY', 'FAZY', 'BLOK.']

// ---------- Panel zasilania śluzy ----------

export const LEFT_WIRES = [
    { id: 'white', name: 'Biały', color: '#eeeeee' },
    { id: 'green', name: 'Zielony', color: '#36c46b' },
    { id: 'blue', name: 'Niebieski', color: '#2f6fe8' },
    { id: 'red', name: 'Czerwony', color: '#df3939' }
]

export const RIGHT_WIRES = [
    { id: 'yellow', name: 'Żółty', color: '#e9c42d' },
    { id: 'gray', name: 'Szary', color: '#8a9099' },
    { id: 'purple', name: 'Fioletowy', color: '#8a3cc4' },
    { id: 'orange', name: 'Pomarańczowy', color: '#f08a24' }
]

export const BREAKERS = [
    { id: 'sys', code: 'CB-1', name: 'SYS', volts: 4 },
    { id: 'net', code: 'CB-2', name: 'NET', volts: 3 },
    { id: 'sec', code: 'CB-3', name: 'SEC', volts: 9 },
    { id: 'pwr', code: 'CB-4', name: 'PWR', volts: 12 },
    { id: 'aux', code: 'CB-5', name: 'AUX', volts: 6 },
    { id: 'ctrl', code: 'CB-6', name: 'CTRL', volts: 2 }
]

// Powyżej tej wartości magistrala sygnalizuje przeciążenie
export const BUS_LIMIT_VOLTS = 30
