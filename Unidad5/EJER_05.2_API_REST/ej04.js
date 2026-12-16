const API = 'https://rickandmortyapi.com/api/character';
async function buscarPersonajes(filtros) {
    const parametros = new URLSearchParams(filtros);
    const url = `${API}?${parametros}`;
    const respuesta = await fetch(url);
    if (respuesta.status === 404) {
        return {
            total: 0,
            personajes: []
        };
    }
    if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    return {
        total: datos.info.count,
        personajes: datos.results
    };
}

async function mostrarBusqueda(filtros) {
    try {
        const resultado = await buscarPersonajes(filtros);
        const parametros = new URLSearchParams(filtros);
        console.log(
            `--- ${parametros} → ${resultado.total} resultados`
        );
        resultado.personajes.slice(0, 3).forEach(personaje => {
            console.log(
                `   · ${personaje.name} (${personaje.species}, ${personaje.status})`
            );
        });

    } catch (error) {
        console.error(error.message);

    }
}

await mostrarBusqueda({
    name: 'rick',
    status: 'alive'
});

await mostrarBusqueda({
    species: 'alien',
    gender: 'female'
});

await mostrarBusqueda({
    name: 'morty smith'
});

await mostrarBusqueda({
    name: 'zzzz'
});
