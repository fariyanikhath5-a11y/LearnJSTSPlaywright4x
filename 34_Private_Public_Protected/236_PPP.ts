class APIClient{
    public baseURL: string;
    protected timeout: number;
    private apiKey: string;

    constructor(baseURL: string, timeout: number, apiKey: string){
        this.baseURL = baseURL;        
        this.timeout = timeout;
        this.apiKey = apiKey;
    }

    private getAuthHeader(): string {
        //return `Bearer ${this.apiKey}`;
        return "Bearer " + this.apiKey;
    }
    
    public sendRequest(path: string): void {
       console.log("GET:" + this.baseURL + path); //GET:https://api.staging.com/health
       console.log("Timeout: " + this.timeout + "ms"); //Timeout: 5000ms
       console.log("Auth Header: " + this.getAuthHeader()); //Auth Header: Bearer key_secret_123
    }
}

class UserAPIClient extends APIClient {
    getUsers(): void {
        console.log("Fetching users(timeout: " + this.timeout + "ms)");
        //console.log("Auth Header: " + this.getAuthHeader()); // Error: Property 'getAuthHeader' is private and only accessible within class 'APIClient'.
        //this.sendRequest("/users");
       console.log("URL:" + this.baseURL + "/users");
    }

}

let client = new APIClient("https://api.staging.com", 5000, "key_secret_123");
console.log("Base URL: "  ,client.baseURL); // Base URL:  https://api.staging.com
client.sendRequest("/health"); // Accessible
