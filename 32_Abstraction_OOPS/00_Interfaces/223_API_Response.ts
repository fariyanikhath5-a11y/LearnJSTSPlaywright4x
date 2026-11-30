// interface. used in API Testing

interface APIResponse{
    statusCode: number;
    body?: string;
    headers?: object;
    responseTime : number;
}

//  GET -> body optional
// POST -> important

const responseDataGET: APIResponse = {
  statusCode : 200,
  responseTime : 100
}

const responseDataPOST : APIResponse = { 
    statusCode : 200 , 
    body : "{'name: fari'}",
    responseTime:200,
    headers : {}

}