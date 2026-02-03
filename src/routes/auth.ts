import { Router } from "express";
import { me, userLogin, userSignup } from "../controllers/auth";
import { errorHandler } from "../error-handler";
import { authMiddlware } from "../middlewares/auth";
// import userLogin from "../controllers/userLoginController";

const authRouter: Router = Router();

authRouter.post('/login', errorHandler(userLogin));
authRouter.post('/signup', errorHandler(userSignup));
authRouter.get('/me', [authMiddlware], errorHandler(me));

export default authRouter;