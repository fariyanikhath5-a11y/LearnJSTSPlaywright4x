class BasePage{
    protected baseURL: string;

    constructor(url: string){
        this.baseURL = url;
    }

    protected navigate(path: string): void {
        console.log("Navigating to: " + this.baseURL + path);//Navigating to: https://app.staging.com/login
    }
}

class LoginPage extends BasePage {
    constructor(){
        super("https://app.staging.com");
    }

    login(user:string): void {
        this.navigate("/login"); 
        console.log("Typing " + user + " into #username"); //Typingadmininto #username
        console.log("clicking #login-btn"); //clicking #login-btn
        //console.log("Logging in user: " + user);
    }
}

let page = new LoginPage();
page.login("admin");