const API_PERSONAJES = 'https://rickandmortyapi.com/api';
const API_RESENAS = 'https://jsonplaceholder.typicode.com';

const pedirJSON = async (url, opciones = {}) => {

    const respuesta = await fetch(url, opciones);

    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al pedir ${url}`);
    }

    return respuesta.json();
};

async function enviarJSON(url, metodo, datos) {

    return await pedirJSON(url, {

        method: metodo,

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(datos)

    });
}

async function ejecutar() {

    try {

        const personaje = await pedirJSON(
            `${API_PERSONAJES}/character/2`
        );

        const resena = {

            title: `Reseña de ${personaje.name}`,

            body: `${personaje.name} es de la especie ${personaje.species} y su estado es ${personaje.status}.`,

            userId: 1

        };

        const creado = await enviarJSON(
            `${API_RESENAS}/posts`,
            'POST',
            resena
        );

        console.log(
            `POST   → ${creado.id} ${creado.title}`
        );

        const actualizado = await enviarJSON(
            `${API_RESENAS}/posts/1`,
            'PUT',
            {
                id: 1,
                ...resena
            }
        );

        console.log(
            `PUT    → ${actualizado.id} ${actualizado.title}`
        );

        const modificado = await enviarJSON(
            `${API_RESENAS}/posts/1`,
            'PATCH',
            {
                title: 'Reseña corregida'
            }
        );

        console.log(
            `PATCH  → ${modificado.title}`
        );

        const respuestaDelete = await fetch(
            `${API_RESENAS}/posts/1`,
            {
                method: 'DELETE'
            }
        );

        console.log(
            `DELETE → ${respuestaDelete.status}`
        );

        const respuestaGet = await fetch(
            `${API_RESENAS}/posts/${creado.id}`
        );
        console.log(
            `GET /posts/${creado.id} → ${respuestaGet.status}`
        );

    } catch (error) {
        console.error('Error:', error.message);
    }
}

ejecutar();
