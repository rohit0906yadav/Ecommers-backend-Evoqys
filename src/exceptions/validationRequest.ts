import { HttpException } from ".";

export class UnprocessebleEntity extends HttpException {
    constructor(error: any, message: string, errorCode: number){
        super(message, errorCode, 422, error);
    };
}