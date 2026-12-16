const API = 'https://rickandmortyapi.com/api';

const pedirJSON = async (url, opciones = {}) => {

    const respuesta = await fetch(url, opciones);
    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al pedir ${url}`);
    }
    return respuesta.json();
};
const segundosDesde = (inicio) =>
    ((Date.now() - inicio) / 1000).toFixed(1);

async function ejecutar() {
    const personaje = await pedirJSON(`${API}/character/1`);

    const urls = personaje.episode.slice(0, 5);

    console.log('--- a) Una detrás de otra');
    let inicio = Date.now();
    const episodiosSecuenciales = [];

    for (const url of urls) {
        const episodio = await pedirJSON(url);
        episodiosSecuenciales.push(episodio);
    }
    console.log(
        `Una detrás de otra: ${segundosDesde(inicio)} s`
    );

    console.log('--- b) Todas a la vez con Promise.all');
    inicio = Date.now();
    const promesas = urls.map(url => pedirJSON(url));
    const episodios = await Promise.all(promesas);
    console.log(
        `Con Promise.all: ${segundosDesde(inicio)} s`
    );
    episodios.forEach(episodio => {
        console.log(
            `${episodio.episode} · ${episodio.name}`
        );

    });

    console.log('--- c) Si una falla, allSettled sigue');
    const pruebas = [
        urls[0],
        `${API}/episode/99999`,
        urls[1]
    ];

    const resultados = await Promise.allSettled(
        pruebas.map(url => pedirJSON(url))
    );

    resultados.forEach(resultado => {

        if (resultado.status === 'fulfilled') {
            console.log(`✔ ${resultado.value.name}`);
        } else {
            console.log(`✘ ${resultado.reason.message}`);
        }
    });
}

ejecutar().catch(error => {
    console.error('Error general:', error.message);
});
