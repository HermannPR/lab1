import React from 'react'

const Segundo = () => {
    const saludo = "Hola, soy el segundo componente"

    const mostrarSaludo = () => {
        return "Este es un saludo desde una funcion"
    }

    return (
        <>
            <h3>Este es el segundo componente</h3>
            <br />
            <p>{saludo}</p>
            <p>{mostrarSaludo()}</p>
        </>
    )
}

export default Segundo