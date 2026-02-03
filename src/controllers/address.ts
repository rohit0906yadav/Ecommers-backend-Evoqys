import { Request, Response } from "express";
import { prismaClient } from "../server";
import { NotFoundException } from "../exceptions/not-found";
import { ErrorCodes } from "../exceptions";

export const addAddress = async (req: Request, res: Response) => {

    const { lineOne, lineTwo, city, pincode, userId } = req.body;

    try {
        const add = await prismaClient.address.create({
            data: {
                lineOne, lineTwo, city, pincode, userId,
            }
        })

        return res.json({message: 'added address for the user'});
    } catch (error) {
        console.log(error);
    }
};

export const updateAddress = (req: Request, res: Response) => {
  try {

    const udpatedAddress = prismaClient.address.update({
      where: { id: +req?.params?.id },
      data: req.body,
    });

    return res.json(udpatedAddress);

  } catch (error) {
    throw new NotFoundException(
      "Address is not found",
      ErrorCodes.NOT_FOUND,
      null,
    );
  }
};

