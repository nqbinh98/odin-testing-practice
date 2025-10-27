// testing.test.js
const {capitalize, reverseString, calculator, caesarCipher, analyzeArray} = require('./testing');

test('Capitalize: Takes a string and returns it with the first character capitalized', () => {
    expect(capitalize('hello')).toBe('Hello');
})

test('Capitalize: Takes a string and returns it empty if it empty string', () => {
    expect(capitalize('')).toBe('');
})

test('ReverseString: Takes a string and returns it reversed', () => {
    expect(reverseString('hello')).toBe('olleh');
})

test('Add: Give sum of two number', () => {
    expect(calculator.add(1, 2)).toBe(3);
})

test('Subtract: Give subtract of two number', () => {
    expect(calculator.subtract(3, 1)).toBe(2);
})

test('Divide: Give divide of two number', () => {
    expect(calculator.divide(6, 3)).toBe(2);
})

test('Multiply: Give multiply of two number', () => {
    expect(calculator.multiply(2, 3)).toBe(6);
})

test('Ceasar cipher: Ưrapping', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
})

test('Ceasar cipher: Case preservation', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
})

test('CaesarCipher: Big key (Modulo 26)', () => {
    expect(caesarCipher('a', 27)).toBe('b'); // 27 mod 26 = 1
});

test('CaesarCipher: Negative key', () => {
    expect(caesarCipher('b', -1)).toBe('a'); 
});

test('Ceasar cipher: Test punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
})

test('Analyze array: Returns an object with the following properties: average, min, max, and length', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toStrictEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
})

