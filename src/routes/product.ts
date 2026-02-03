import { Router } from "express";
import { errorHandler } from "../error-handler";
import { authMiddlware } from "../middlewares/auth";
import { createProduct, getProductById, getProducts, getProductsList, updateProduct } from "../controllers/products";
import { adminMiddlware } from "../middlewares/admin";

const productRouter: Router = Router();

productRouter.post('/add-product',[authMiddlware, adminMiddlware], errorHandler(createProduct));
productRouter.get('/list', [authMiddlware], errorHandler(getProductsList));
productRouter.post('/:id', [authMiddlware], errorHandler(updateProduct));
productRouter.get('/:id', [authMiddlware], errorHandler(getProductById));
productRouter.get('/',[authMiddlware], errorHandler(getProducts));

export default productRouter;