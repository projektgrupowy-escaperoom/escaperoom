import { OBRAZY } from './data'

export default function Room3Scene({
    openPanel,
    znajdzZwoj,
    straznicyOdkryci,
    kluczeZdobyte,
    bramaOtwarta,
}) {
    return (
        <div className="game-room3-container">
            <img
                className="game-room3-background"
                src={OBRAZY.komnata}
                alt="Komnata Zapomnianych Strażników"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-mummy-papyrus"
                onClick={znajdzZwoj}
                aria-label="Papirus przy mumii"
                title="Otwórz papirus z alfabetem"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-guardians"
                onClick={() => openPanel('guardians')}
                aria-label="Posągi czterech strażników"
                title="Ułóż strażników"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-scroll-one"
                onClick={() => openPanel('papyrusTravel')}
                aria-label="Papirus z opisem podróży"
                title="Przeczytaj papirus"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-scroll-two"
                onClick={() => openPanel('papyrusHistory')}
                aria-label="Papirus historyczny"
                title="Przeczytaj kroniki"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-map"
                onClick={() => openPanel('map')}
                aria-label="Mapa komnaty"
                title="Otwórz mapę"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-scroll-three"
                onClick={() => openPanel('papyrusDamaged')}
                aria-label="Uszkodzony papirus"
                title="Obejrzyj uszkodzony papirus"
            />

            <button
                type="button"
                className="game-r3-hotspot r3-scroll-four"
                onClick={() => openPanel('papyrusNotes')}
                aria-label="Notatki badacza"
                title="Przeczytaj notatki badacza"
            />

            {straznicyOdkryci && (
                <>
                    <div className="r3-wall-opening">
                        <span>UKRYTA KOMNATA</span>
                    </div>

                    <button
                        type="button"
                        className="game-r3-hotspot r3-hidden-riddle"
                        onClick={() => openPanel('sphinx')}
                        aria-label="Zagadka Sfinksa"
                        title="Otwórz zagadkę Sfinksa"
                    />
                </>
            )}

            {kluczeZdobyte && (
                <button
                    type="button"
                    className="game-r3-hotspot r3-door"
                    onClick={() => openPanel('doors')}
                    aria-label="Brama czterech strażników"
                    title="Otwórz mechanizm drzwi"
                />
            )}

            {bramaOtwarta && (
                <div className="r3-gate-status">
                    Brama została otwarta
                </div>
            )}
        </div>
    )
}
