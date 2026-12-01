import * as readline from 'node:readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter array elements: ", (input: string) => {

    const nums: number[] = input.trim().split(/\s+/).map(Number);

    const unique: number[] = [];

    for (let i = 0; i < nums.length; i++) {
        if (i === 0 || nums[i] !== nums[i - 1]) {
            unique.push(nums[i]);
        }
    }

    console.log(unique.length);
    console.log(unique.join(' '));

    rl.close();
});

// editor code: 
//    const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
// // Write your solution here

// const unique = [];

// for (let i = 0; i < nums.length; i++) {
//     if (i === 0 || nums[i] !== nums[i - 1]) {
//         unique.push(nums[i]);
//     }
// }

// console.log(unique.length);
// console.log(unique.join(' '));