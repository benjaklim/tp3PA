function wordFreq(text) {
    const limpio = text.toLowerCase().replace(/[,.:;!?]/g, '');
    
    const palabras = limpio.split(/\s+/);
    
    const frecuencia = new Map();
    
    for (const palabra of palabras) {
        if (palabra === '') continue;
        frecuencia.set(palabra, (frecuencia.get(palabra) || 0) + 1);
    }
    
    return frecuencia;
}

const resultado = wordFreq("Hola, hola! chau.");
console.log(resultado); 
