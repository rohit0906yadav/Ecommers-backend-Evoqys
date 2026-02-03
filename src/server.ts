import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";
import rootRouter from "./routes";
import { PrismaClient } from "./generated/client";
import { PORT } from "./secrets";
import { errorMiddlware } from "./middlewares/errors";
import { userSignupSchema } from "./schema/user";
// import { PrismaClient } from "@prisma/client";
// import { PrismaClient } from "../generated";
dotenv.config();

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

export const prismaClient = new PrismaClient({
    log:['query']
  });

  // .$extends({
  //   query: {
  //     user: {
  //       create({args, query}){
  //         args.data = userSignupSchema.parse(args.data)
  //         return query(args)
  //       }
  //     }
  //   }
  // })

app.use('/api', rootRouter);

app.use(errorMiddlware);

app.listen(PORT, () => {
  console.log(`server is running on the port ${PORT}`);
});
