function isBalanced(s) {
    const stack = [];
    const open = "([{";
    const close = ")]}";
    const match = { ')':'(', ']':'[', '}':'{' };

    for (const char of s) {
        if (open.includes(char)) {
            stack.push(char);
        } else if (close.includes(char)) {
            if (stack.pop() !== match[char]) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

console.log(isBalanced("([]{})"));
console.log(isBalanced("(]"));
console.log(isBalanced("([)]"));
console.log(isBalanced("()[]{}"));
