import React from 'react'
import { bancos } from './assets/bancos.js'

const TercerComponente = () => {
    return (
        <div>
            <h3>Lista de Aeropuertos</h3>
            <ul>
                {airports.map((a) => (
                    <li key={a.id}>
                        {a.id} — {a.name}
                        
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default TercerComponente