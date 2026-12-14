
import { useState } from 'react'
import LabRoom1 from './room1'
import LabRoom2 from './room2'
import LabRoom3 from './room3'
import LabRoom4 from './room4'

export default function LaboratoryGame() {
    const [pokoj, setPokoj] = useState(1)

    return (
        <>
            {pokoj === 1 && (
                <LabRoom1
                    onEnterNextRoom={() => setPokoj(2)}
                />
            )}

            {pokoj === 2 && (
                <LabRoom2
                    onEnterNextRoom={() => setPokoj(3)}
                />
            )}

            {pokoj === 3 && (
                <LabRoom3
                    onEnterNextRoom={() => setPokoj(4)}
                />
            )}
            
            {pokoj === 4 && (
                <LabRoom4 />
            )}

        </>
    )
}
