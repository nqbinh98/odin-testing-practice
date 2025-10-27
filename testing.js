// testing.js
function reverseString(str) {
    // console.log(str.split('').reverse().join(''));
    return str.split('').reverse().join('');
}

function capitalize(str) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1)
}

var calculator = {
    add: function (a, b) {
        return a + b;
    },
    subtract: function (a, b) {
        return a - b;
    },
    divide: function (a, b) {
        return a / b;
    },
    multiply: function (a, b) {
        return a * b;
    },
}

// Cụm ký tự	Mã ASCII
// a - z	97 -> 122
// A - Z	65 -> 90
function caesarCipher (str, key) {
    const shift = (key % 26 + 26) % 26
    let result = '';

    for (let i = 0; i < str.length; i++) {
        const char = str[i]
        const charCode = str.charCodeAt(i);

        if (charCode >= 97 && charCode <= 122) {
            let newCharCode = (charCode - 97 + shift) % 26 + 97;
            result += String.fromCharCode(newCharCode)
        } else if (charCode >= 65 && charCode <= 90) {
            let newCharCode = (charCode - 65 + shift) % 26 + 65;
            result += String.fromCharCode(newCharCode)
        } else {
            result += char;
        }
    }
    return result;
}

function analyzeArray (arr) {
    let result = {};
    let sumAll = 0;
    let min = arr[0];
    let max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        sumAll += arr[i];

        if (min > arr[i]) {
            min = arr[i]
        } 
        if (max < arr[i]) {
            max = arr[i]
        } 
    }
    result.average = sumAll / arr.length;
    result.min = min;
    result.max = max;
    result.length = arr.length;
    return result;
}
module.exports = {reverseString, capitalize, calculator, caesarCipher, analyzeArray};