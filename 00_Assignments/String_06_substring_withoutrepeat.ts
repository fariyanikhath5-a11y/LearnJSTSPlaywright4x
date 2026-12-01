const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter a string: ', (s: string) => {

    let start = 0;
    let maxLength = 0;
    let seen = new Set<string>();

    for (let end = 0; end < s.length; end++) {

        while (seen.has(s[end])) {
            seen.delete(s[start]);
            start++;
        }

        seen.add(s[end]);

        let length = end - start + 1;

        if (length > maxLength) {
            maxLength = length;
        }
    }

    console.log(maxLength);

    rl.close();
});


//editor:
// Given a single string read from stdin, find the length of the longest substring that contains no repeating characters. Print only the length as an integer.

// Input
// abcabcbb
// Output
// 3
// The longest substring without repeating characters is "abc", which has length 3.
// const input = require('fs').readFileSync(0, 'utf8');
// const s = input.split('\n')[0].trim();

// // Write your solution here
// let start = 0;
// let maxLength = 0;
// let seen = new Set<string>();

// for (let end = 0; end < s.length; end++) {
//     while (seen.has(s[end])) {
//         seen.delete(s[start]);
//         start++;
//     }

//     seen.add(s[end]);

//     let length = end - start + 1;

//     if (length > maxLength) {
//         maxLength = length;
//     }
// }

// console.log(maxLength);