const API = 'https://rickandmortyapi.com/api';
async function obtenerPersonaje(id) {
    const respuesta = await fetch(`${API}/character/${id}`);
    if (!respuesta.ok) {
        const datosError = await respuesta.json();
        throw new Error(
            `HTTP ${respuesta.status} · ${datosError.error}`
        );
    }
    return await respuesta.json();
}

async function ejecutar() {
    console.log('--- a) Uno a uno');
    const ids = [1, 2, 99999];

    for (const id of ids) {

        try {
            const personaje = await obtenerPersonaje(id);
            console.log(`✔ ${id} · ${personaje.name}`);
        } catch (error) {
            console.log(`✘ ${id} · ${error.message}`);
        }
    }
    console.log('--- b) Varios en una sola petición');

    try {
        const personajes = await obtenerPersonaje('1,2,3');
        const nombres = personajes.map(p => p.name);
        console.log(nombres.join(', '));

    } catch (error) {
        console.error(error.message);
    }
}

ejecutar();
