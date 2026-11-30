// Readonly

interface Point{
    readonly x: number;
    readonly y: number;
}

const point : Point = { 
    x: 10,
    y:20,
}

console.log(point);

//point.x = 26;
console.log(point);