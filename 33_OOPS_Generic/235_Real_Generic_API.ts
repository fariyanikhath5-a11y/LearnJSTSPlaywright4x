function wrapResponse<T>(statusCode: number , data:T): { statusCode: number; data:T} {
    return {
        statusCode: statusCode,
        data: data
    };
}

let userResp = wrapResponse<string>(200, "Admin");
console.log(userResp); //{ statusCode: 200, data: 'Admin' }

let flagResp = wrapResponse<boolean>(200, true);
console.log(flagResp); //{ statusCode: 200, data: true }
