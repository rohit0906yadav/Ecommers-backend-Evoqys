import {z} from 'zod';

export const userSignupSchema = z.object({
    name: z.string(),
    email: z.email(),
    password: z.string().min(6)
});

export const userLoginSchema = z.object({
    email: z.email(),
    password: z.string().min(6)
});

export const productSchema = z.object({
    name: z.string(),
    description: z.string(),
    price: z.number(),
    tag: z.array(z.string()),
});

export const updateProductSchema = z.object({
  ...productSchema,
}).partial();

