import { z } from 'zod';

export const PaginationSchema = z.object({
  total_pages: z.number(),
  current_page: z.number(),
  has_pre: z.boolean(),
  has_next: z.boolean(),
  category: z.string().nullable().optional(),
});

export const ProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.string().optional(),
  area: z.string().optional(),
  origin_price: z.number(),
  price: z.number(),
  is_enabled: z.union([z.boolean(), z.number()]).optional(),
  imageUrl: z.string().optional(),
  imagesUrl: z.array(z.string()).optional(),
  description: z.string().optional(),
  content: z.string().optional(),
  num: z.number().optional(),
  unit: z.string().optional(),
});

export const ProductsPageResponseSchema = z.object({
  success: z.boolean(),
  products: z.array(ProductSchema),
  pagination: PaginationSchema,
  messages: z.string().optional(),
});

export const AllProductsResponseSchema = z.object({
  success: z.boolean(),
  products: z.array(ProductSchema),
  messages: z.string().optional(),
});

export const SingleProductResponseSchema = z.object({
  success: z.boolean(),
  product: ProductSchema,
  messages: z.string().optional(),
});

export const BaseResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  messages: z.string().optional(),
});

// 從 Zod schema 推斷出的型別
export type Pagination = z.infer<typeof PaginationSchema>;
export type Product = z.infer<typeof ProductSchema>;
export type ProductsPageResponse = z.infer<typeof ProductsPageResponseSchema>;
export type AllProductsResponse = z.infer<typeof AllProductsResponseSchema>;
export type SingleProductResponse = z.infer<typeof SingleProductResponseSchema>;
export type BaseResponse = z.infer<typeof BaseResponseSchema>;
