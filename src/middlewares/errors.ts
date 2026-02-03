import { NextFunction, Request, Response } from "express";
import { ErrorCodes, HttpException } from "../exceptions";

export const errorMiddlware = (
  error: HttpException,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  res.status(error.statusCode).json({
    message: error.message,
    errorCodes: error.errorCode,
    error: error.errors,
  });
};
