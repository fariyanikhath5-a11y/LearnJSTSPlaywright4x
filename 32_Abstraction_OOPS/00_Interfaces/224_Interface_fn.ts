interface calculator {
    add(a:number , b: number) : number;
    subtract(a:number , b: number) : number;
}

const calc: calculator = {
    add : (a,b) => a+b ,
    subtract : (a,b) => a-b
}

console.log(calc.add(3,4)); //7

console.log(calc.subtract(12,11));//1

console.log(calc.subtract(11,13));//-2