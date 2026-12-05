class playwrightConfig{
    private readonly baseURL: string;
    private readonly timeout: number;
    private readonly retries: number;
    constructor(url: string, timeout: number, retries: number){
        this.baseURL = url;
        this.timeout = timeout;
        this.retries = retries;
    }

    showConfig(): void {
        console.log("url: " + this.baseURL); //url: https://app.staging.com
        console.log("Timeout: " + this.timeout+ "ms"); //Timeout: 5000ms
        console.log("Retries: " + this.retries);//Retries: 3
    }
}

let config = new playwrightConfig("https://app.staging.com", 5000, 3);
config.showConfig();

//config.baseURL = "https://app.production.com"; //Error: Cannot assign to 'baseURL' because it is a read-only property.  
