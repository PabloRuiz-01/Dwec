const API = 'https://rickandmortyapi.com/api';

const pruebas = [
    ['Correcta', `${API}/character/1`],
    ['No existe', `${API}/character/99999`],
    ['Sin conexión', 'https://rickandmortyapi.invalid/api/character/1'],
    ['No es JSON', 'https://rickandmortyapi.com/'],
];

async function pedirJSON(url) {
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error(`HTTP ${respuesta.status}`);
    }
    return await respuesta.json();
}

function explicarError(error) {
    if (error instanceof TypeError) {
        return 'Sin conexión o dirección inexistente';
    }
    if (error instanceof SyntaxError) {
        return 'La respuesta no es JSON válido';
    }
    return `El servidor ha respondido con un error (${error.message})`;
}

async function ejecutar() {
    for (const [nombre, url] of pruebas) {
        try {
            const datos = await pedirJSON(url);
            console.log(`✔ ${nombre} → ${datos.name}`);
        } catch (error) {
            console.log(
                `✘ ${nombre} → ${explicarError(error)}`
            );

        }
    }
}

ejecutar();
