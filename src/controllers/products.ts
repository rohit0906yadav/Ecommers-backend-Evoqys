import { Request, Response } from "express";
import { prismaClient } from "../server";
import { ErrorCodes } from "../exceptions";
import { UnprocessebleEntity } from "../exceptions/validationRequest";
import { NotFoundException } from "../exceptions/not-found";

export const createProduct = async (req: Request, res: Response) => {
    const {name, price, description, tags } = req?.body;
    const productTags = tags?.join(",");

    const product = await prismaClient.product.create({
      data: {
        name,
        price: Number(price),
        description,
        tags: productTags,
      },
    });

    return res.json(product);
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prismaClient.product.findMany();

    return res.json({data: products});
  } catch (error) {
    console.log(error);
  }
};

// get Products without skip (Pagination like);
export const getProductById = async (req: Request, res: Response) => {
  try{

    console.log('id -', req.params.id);
    const product = await prismaClient.product.findFirstOrThrow({
      where: { id: +req?.params?.id },
    });
    
    console.warn('product -', product);
    res.json(product);
  } catch (error) {
    throw (new NotFoundException("Product not found", ErrorCodes.NOT_FOUND, error));
  }
};

export const updateProduct = async (req: Request, res: Response) => {

 try {
  const product = req.body;
  
  if(product.tags) {
    product.tags = product.tags.join(",");
  }

  const updateProduct = await prismaClient.product.update({
    where: {
      id: +req?.params?.id
    },
    data: product
  });
  
  return res.json(updateProduct);
 } catch(error) {
    throw (new NotFoundException("Product Not Found", ErrorCodes.NOT_FOUND, null));
 }
};

//get Products (list) with skip (Pagination like);
export const getProductsList = async (req: Request, res: Response) => {
  try {
    const count = await prismaClient.product.count();
    const skip = Number(req.query.skip ?? 0);

    const products = await prismaClient.product.findMany({
      skip: skip, 
      take: 5
    });

    return res.json({count, data: products});
  } catch (error) {
    console.log(error);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    if(req.params.id){
      const deletedProdcut = await prismaClient.product.delete({where:{id: +req.params.id}});
      res.send({message: 'Item deleted successfully'});
    }
  } catch (error) {
    throw (new NotFoundException('Product not found', ErrorCodes.NOT_FOUND, null));
  }
};