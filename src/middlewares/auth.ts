import { NextFunction, Request, Response } from "express";
import { UnauthorizedException } from "../exceptions/unathorized";
import { ErrorCodes } from "../exceptions";
import * as jwt from "jsonwebtoken";
import { JWT_SECRET } from "../secrets";
import { prismaClient } from "../server";

// export const authMiddlware = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   const authHeader = req.headers.authorization;

//   //2. if token/authHeader not present throw an error

//   if (!authHeader) {
//     next(
//       new UnauthorizedException("Unauthorized", ErrorCodes.UNAUTHORIZED, null),
//     );
//     return;
//   }

//   // 2. extract token from request headers
//   const token = authHeader.split(" ")[1];

//   try {
//     // 3. If the token is present Verify that token and extract the payload
//     const payload: any = jwt.verify(token, JWT_SECRET);

//     // 4. To get the user from the payload
//     const user = await prismaClient.user.findFirst({
//       where: { id: payload.id },
//     });

//     if (!user) {
//       next(
//         new UnauthorizedException(
//           "Unauthorized",
//           ErrorCodes.UNAUTHORIZED,
//           null,
//         ),
//       );
//     }

//     // 5. to attach the user in the current request object
//     req.user = user;
//     next();
//   } catch (error: any) {}
// };

export const authMiddlware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader:any = req?.headers?.authorization;

    if (!authHeader) {
        console.warn('got the error');
      throw new UnauthorizedException("Unauthorized", ErrorCodes.UNAUTHORIZED, null);
    }

    const token = authHeader.split(" ")[1];
    const payload = jwt.verify(token, JWT_SECRET) as { id: number };

    const user = await prismaClient.user.findUnique({
      where: { id: payload.id },
    });

    if (!user) {
      throw new UnauthorizedException("Unauthorized", ErrorCodes.UNAUTHORIZED, null);
    }

    console.log(user, 'user');
    req.user = user;
    next();
  } catch (error) {
    next(
      new UnauthorizedException("Unauthorized", ErrorCodes.UNAUTHORIZED, error)
    );
  }
};
