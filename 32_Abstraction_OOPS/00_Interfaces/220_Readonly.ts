// Readonly

interface Point{
    x: number;
    y: number;
}

const point: Point = {
    x: 20,
    y:25,
 }

 console.log(point);

 point.x = 15;
 console.log(point);

//  //o/p:
//  { x: 20, y: 25 }
// { x: 15, y: 25 }