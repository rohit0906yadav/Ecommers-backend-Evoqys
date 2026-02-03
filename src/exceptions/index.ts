// Message, status code, error code, error

export class HttpException extends Error {
    message: string;
    errorCode: ErrorCodes;
    statusCode: number;
    errors: any;

    constructor(messagge: string, errorCode: ErrorCodes, statusCode: number, error: any){
        super(messagge);
        this.message = messagge;
        this.errors = error;
        this.errorCode = errorCode;
        this.statusCode = statusCode;
    }
}

export enum ErrorCodes {
    USER_NOT_FOUND = 1001,
    USER_ALREADY_EXISTS = 1002,
    INCORRECT_PASSWORD = 1003,
    UNPROCESSEBLE_ENTITY = 2001,
    INTERNAL_ERROR = 500,
    UNAUTHORIZED = 401,
    NOT_FOUND = 404,  
}