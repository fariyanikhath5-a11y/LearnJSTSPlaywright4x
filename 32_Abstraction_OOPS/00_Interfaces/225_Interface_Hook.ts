interface TestHook{
   (testname: string) :void;
} 
let beforeEachHook : TestHook = function(testname:string): void
{ 
    console.log("[Before ] Setting up:" + testname);
}

let afterEachHook : TestHook = function (testname:string) : void{
    console.log("[After] tearing down:" + testname);
}

beforeEachHook("Login test"); //o/p: rnJSTSPlaywright4x\32_Abstraction_OOPS\00_Interfaces\225_Interface_Hook.ts"
// o/p: [Before ] Setting up:Login test


