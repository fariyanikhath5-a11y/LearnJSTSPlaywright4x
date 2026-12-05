abstract class BaseTest {
    protected testName: string;
    constructor(testName: string) {
        this.testName = testName;
    }
    abstract setup(): void;
    abstract execute(): void;
    abstract teardown(): void;
    abstract loan(): void;

    loan1(): void {
        //console.log("Loan1 method from BaseTest class");
        console.log("Loan given already");

    }
}

class UITest extends BaseTest {
    setup(): void {
        console.log("Setup :Launch browser"); //Setup :Launch browser
    }

    execute(): void {
        console.log("Execute :click buttons , fill forms");//Execute :click buttons , fill forms
    }

    teardown(): void {
        console.log("Teardown :close browser");//Teardown :close browser
    }
    loan(): void {
        console.log("Give Loan !");//Give Loan !
    }
}

/*let ui=new UITest("UI Test");
ui.setup();
ui.execute();
ui.teardown();
ui.loan(); */

let ui: BaseTest = new UITest("UI Test");
ui.setup();
ui.execute();
ui.teardown();
ui.loan();