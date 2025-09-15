function sortByMany(list, specs) {
    const listaClon = [...list];
    listaClon.sort((a, b) => {
        for (const { key, dir } of specs) {
            const valA = a[key];
            const valB = b[key];
            if (valA < valB) return dir === 'asc' ? -1 : 1;
            if (valA > valB) return dir === 'asc' ? 1 : -1;
        }
        return 0;
    });

    return listaClon;
}

const usuarios = [
    { nombre: "Ana", lastName: "Perez", age: 30 },
    { nombre: "Luis", lastName: "Gomez", age: 25 },
    { nombre: "Juan", lastName: "Perez", age: 35 },
    { nombre: "Maria", lastName: "Gomez", age: 28 },
];

const ordenados = sortByMany(usuarios, [
    { key: "lastName", dir: "asc" },
    { key: "age", dir: "desc" }
]);

console.log(ordenados);
