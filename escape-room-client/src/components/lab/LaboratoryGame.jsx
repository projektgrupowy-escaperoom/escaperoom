import { useState } from 'react'
import LabRoom1 from './room1'
import LabRoom2 from './room2'

export default function LaboratoryGame() {
    const [pokoj, setPokoj] = useState(1)

    return (
        <>
            {pokoj === 1 && (
                <LabRoom1
                    onEnterNextRoom={() => setPokoj(2)}
                />
            )}

            {pokoj === 2 && <LabRoom2 />}
        </>
    )
}