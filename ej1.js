function sumUnique(nums) {
    const solonumeros = nums.filter(n=> Number.isFinite(n));
    const duplicados = [...new Set(solonumeros)];
    const suma = duplicados.reduce ((total, num) => total+num,0);
    return suma
}

console.log(sumUnique([2,3,3,4,"3"]));
console.log(sumUnique([2,3,7,5,4,4,4,5,5,3,2,4,5,3,"3"]));