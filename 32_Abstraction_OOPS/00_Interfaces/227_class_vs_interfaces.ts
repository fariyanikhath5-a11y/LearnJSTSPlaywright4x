interface Executable{
  name:string;
  run(): void;
  getStatus(): string;
}

class TestCase implements Executable { 
    name: string;
    constructor(name:string){
        this.name = name;
    }

    run():void{
        console.log("[Run]" + this.name);
    }
    getStatus(): string {
        return "PASS";
    }

}
let a = new TestCase("Fari");
console.log(a.name , a.run); // o/p: Fari [Function: run]
