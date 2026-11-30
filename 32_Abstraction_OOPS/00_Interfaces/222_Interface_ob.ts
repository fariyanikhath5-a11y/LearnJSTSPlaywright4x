interface BasePage{
    url: string
    title: string
}

interface LoginPage extends BasePage{
    usernameSelector: string,
    passwordSelector: string;
    loginButtonSelector: string,
}

interface freeTrialPage extends BasePage{
    usernameSelector : string;
    submitButtonSelector:string;
}

const loginpage: LoginPage = {
    url: "/login",
    title: "Login Page",
    usernameSelector: "#username",
    passwordSelector : "#password",
    loginButtonSelector: "#login-btn"
}

let freetrialpage : freeTrialPage = {
    url : "/free-trial",
    title: "Free Page",
    usernameSelector : "#username",
    submitButtonSelector : "submit" ,   
}

console.log("URL :" , loginpage.url);
console.log("Title:" , loginpage.title);
console.log("username field:" ,loginpage.usernameSelector);
console.log("pw field:" , loginpage.passwordSelector);

//o/p:
// URL : /login
// Title: Login Page
// username field: #username
// pw field: #passwords