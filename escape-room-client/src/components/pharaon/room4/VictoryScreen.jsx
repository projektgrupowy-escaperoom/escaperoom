
import { Link } from 'react-router-dom'
export default function VictoryScreen() {


    return (
        <main className="room4-victory">
            <div className="room4-victory-overlay">
                <div className="room4-victory-content">
                    <h1>🏆 Udało Ci się uciec ze świątyni!</h1>

                    <p>
                        Ostatnia kamienna brama powoli się otwiera.
                        Po raz pierwszy od wielu godzin widzisz
                        prawdziwe światło dzienne.
                    </p>

                    <p>
                        Wychodzisz na rozgrzane piaski pustyni.
                        Za Tobą pozostaje świątynia faraona,
                        pełna tajemnic i starożytnych zagadek.
                    </p>

                    <p>
                        <strong>
                            Gratulacje! Ukończyłeś wszystkie cztery
                            komnaty i wydostałeś się ze świątyni!
                        </strong>
                    </p>

                    <Link
                        to="/"
                        className="r4-action-button r4-home-button"
                    >
                        Wróć na stronę główną
                    </Link>
                    

                </div>
            </div>
        </main>
    )
}