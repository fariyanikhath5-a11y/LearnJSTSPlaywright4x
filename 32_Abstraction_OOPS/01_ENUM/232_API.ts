enum HttpMethod{
    Geto = "GET",
    posto = "POST",
    puto = "PUT",
    deleto = "DELETE"
}

function sendRequest(method: HttpMethod , endpoint: string) : void {
    console.log(method + " " + endpoint +  " -> 200 OK");
}

sendRequest(HttpMethod.Geto , "/api/users"); //GET /api/users -> 200 OK
sendRequest(HttpMethod.posto , "/api/user"); //POST /api/user -> 200 OK
sendRequest(HttpMethod.deleto , "/api/users/1"); //DELETE /api/users/1 -> 200 OK