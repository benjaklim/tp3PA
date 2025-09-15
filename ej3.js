function groupBy(list, keyOrFn) {
    const resultado = {};
    list.forEach(item => {
        const clave = typeof keyOrFn === 'function' ? keyOrFn(item) : item[keyOrFn];
        if (!resultado[clave]) {
            resultado[clave] = [];
        }
        resultado[clave].push(item);
    });
    return resultado;
}

console.log(groupBy([{t:'a'},{t:'b'},{t:'a'}], 't'));
console.log(groupBy([6,7,8,9], n => n % 2 ? 'impar' : 'par'));
