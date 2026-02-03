import { Router } from "express";
import authRouter from "./auth";
import productRouter from "./product";
import addressRoutes from "./address";

const rootRouter = Router();

rootRouter.use('/auth', authRouter);
rootRouter.use('/products', productRouter);
rootRouter.use('/address', addressRoutes);

export default rootRouter;