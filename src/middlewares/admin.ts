import { Request, Response, NextFunction } from "express";
import { UnauthorizedException } from "../exceptions/unathorized";
import { ErrorCodes } from "../exceptions";
import { Role } from "../generated/enums";

export const adminMiddlware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  if (req?.user?.role === "ADMIN") {
    next();
  } else {
    throw new UnauthorizedException(
      "Unauthorized",
      ErrorCodes.UNAUTHORIZED,
      null,
    );
  }
};
