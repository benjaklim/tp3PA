function debounce(fn, delay) {
    let timerId;

    return function(...args) {
        const contexto = this;

        if (timerId) clearTimeout(timerId);

        timerId = setTimeout(() => {
            fn.apply(contexto, args);
        }, delay);
    };
}

const buscar = (texto) => console.log("Buscando:", texto);
const buscarDebounced = debounce(buscar, 500);

buscarDebounced("Hola");
buscarDebounced("Hola m");
