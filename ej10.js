function withTimeout(promise, ms) {
    const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), ms)
    );
    return Promise.race([promise, timeout]);
}

function allSettledLite(promises) {
    const wrapped = promises.map(p =>
        p
        .then(value => ({ status: 'fulfilled', value }))
        .catch(reason => ({ status: 'rejected', reason }))
    );
    return Promise.all(wrapped);
}

const ejemplo1 = new Promise(resolve => setTimeout(() => resolve("Listo!"), 2000));
withTimeout(ejemplo1, 1000)
    .then(console.log)
    .catch(console.error);

const ok = Promise.resolve(42);
const falla = Promise.reject("Error");
allSettledLite([ok, falla])
    .then(console.log);
