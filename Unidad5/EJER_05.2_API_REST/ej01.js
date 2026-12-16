const URL = 'https://rickandmortyapi.com/api/character/1';

async function obtenerPersonaje() {
    try {
        const respuesta = await fetch(URL);
        console.log(`Estado: ${respuesta.status} · ok: ${respuesta.ok}`);

        const personaje = await respuesta.json();
        console.log(
            `${personaje.name} · ${personaje.status} · ${personaje.species}`
        );

        console.log(`Origen: ${personaje.origin.name}`);
        console.log(`Aparece en ${personaje.episode.length} episodios`);
        console.log(`Foto: ${personaje.image}`);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

obtenerPersonaje();
