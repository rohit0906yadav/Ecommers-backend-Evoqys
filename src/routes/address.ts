// import { express } from "express";

import { Router } from "express";
import { addAddress } from "../controllers/address";
import { errorHandler } from "../error-handler";

const addressRoutes = Router();

addressRoutes.post('/', errorHandler(addAddress));

export default addressRoutes;