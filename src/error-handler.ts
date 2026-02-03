// import { NextFunction, Request, RequestHandler } from "express";
// import { ErrorCodes, HttpException } from "./exceptions";
// import { InternalException } from "./exceptions/internalException";

// export const errorHandler = (method: Function) => {
//     return(req: Request, res: Response, next: NextFunction) => {
//         try {
//             method(req, res, next);
//         } catch (error: any) {
//             let exception: HttpException;
//             if(error instanceof HttpException){
//                 exception = error;
//             }else {
//                 exception = new InternalException("Some thing went wrong", error, ErrorCodes.INTERNAL_ERROR);
//             }
//             next(exception);
//         }
//     }
// };

import { RequestHandler } from "express";
import { ErrorCodes, HttpException } from "./exceptions";
import { InternalException } from "./exceptions/internalException";

export const errorHandler =
  (method: RequestHandler): RequestHandler =>
  async (req, res, next) => {
    try {
      await method(req, res, next);
    } catch (error: any) {
      const exception =
        error instanceof HttpException
          ? error
          : new InternalException(
              "Something went wrong",
              error,
              ErrorCodes.INTERNAL_ERROR,
            );

      next(exception);
    }
  };
