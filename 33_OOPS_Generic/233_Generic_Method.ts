function getString(name: string): string {
    return "Fari";
}

getString("Fari");
//getString(123);// Error: Argument of type 'number' is not assignable to parameter of type 'string'. 

function getFirstResult<T>(result: T[]): T {
    return result[0]!; // Non-null assertion operator is used to tell TypeScript that the value will not be null or undefined

}
let firstNumber = getFirstResult<number>([1, 2, 3]); // firstNumber is of type number
let firstString = getFirstResult<string>(["Fari", "John"]); // firstString is of type string
let firstBoolean = getFirstResult<boolean>([true, false]); // firstBoolean is of type boolean
getFirstResult(["Fari"]);
getFirstResult([1, 2, 3]);
// getFirstResult([true, false]); // Error: Argument of type 'boolean[]' is not assignable to parameter of type 'string[]'. 
console.log("First code: " + firstNumber); // Output: 1
console.log("First string: " + firstString); // Output: Fari
console.log("First boolean: " + firstBoolean); // Output: true
