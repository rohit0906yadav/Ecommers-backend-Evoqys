import { NextFunction, Request, Response } from "express";
import { prismaClient } from "../server";
import { compareSync, hashSync } from "bcrypt";
import * as jwt from "jsonwebtoken";
import { JWT_SECRET } from "../secrets";
import { BadRequestsException } from "../exceptions/badRequest";
import { ErrorCodes } from "../exceptions";
import { UnprocessebleEntity } from "../exceptions/validationRequest";
import { userLoginSchema, userSignupSchema } from "../schema/user";

export const userSignup = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  try {
    userSignupSchema.parse(req.body);
    const { email, password, name } = req.body;

    const user = await prismaClient.user.findFirst({
      where: {
        email,
      },
    });

    if (user) {
      return next(
        new BadRequestsException(
          "User Already exists",
          ErrorCodes.USER_ALREADY_EXISTS,
        ),
      );
    }

    const userData = await prismaClient.user.create({
      data: {
        name,
        email,
        password: hashSync(password, 10),
      },
    });

    res.json(userData);
  } catch (error: any) {
    console.log(error.issues, '111');
    next(new UnprocessebleEntity(error.issues, "Unprocesseble Entity", ErrorCodes.UNPROCESSEBLE_ENTITY))
  }
};

export const userLogin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  userLoginSchema.parse(req.body);

  // try {
  //   const { email, password } = req.body;

  //   const user = await prismaClient.user.findFirst({ where: { email } });

  //   if (!user) {
  //     throw Error("please signup first");
  //   }

  //   console.log(compareSync(password, user?.password), "check-passwordj");

  //   if (!compareSync(password, user?.password)) {
  //     return next(
  //       new BadRequestsException(
  //         "Incorrect Password",
  //         ErrorCodes.INCORRECT_PASSWORD,
  //       ),
  //     );
  //   }

  //   const token = jwt.sign(
  //     { userId: user.id, name: user.name, email: user.email },
  //     JWT_SECRET,
  //   );

  //   return res.json({
  //     userId: user.id,
  //     token,
  //   });
  // } catch (error) {
  //   console.log(error);
  // }

   const { email, password } = req.body;

    const user = await prismaClient.user.findFirst({ where: { email } });

    if (!user) {
      throw Error("please signup first");
    }

    console.log(compareSync(password, user?.password), "check-passwordj");

    if (!compareSync(password, user?.password)) {
      return next(
        new BadRequestsException(
          "Incorrect Password",
          ErrorCodes.INCORRECT_PASSWORD,
        ),
      );
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      JWT_SECRET,
    );

    return res.json({
      userId: user.id,
      token,
    });
};

export const me = (req:Request, res:Response, next:NextFunction) =>{
  return res.json(req.user);
}