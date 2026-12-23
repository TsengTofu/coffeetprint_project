import { type ZodSchema } from "zod";
import {
  getAdminProducts,
  getAllProducts,
  getProductsByPage,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./api";
import {
  ProductsPageResponseSchema,
  AllProductsResponseSchema,
  BaseResponseSchema,
  type ProductsPageResponse,
  type AllProductsResponse,
  type BaseResponse,
} from "./schemas";

function validate<T>(schema: ZodSchema<T>, data: unknown, label: string): T {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    console.warn(`[productService] ${label} 驗證失敗:`, parsed.error.flatten());
    return data as T;
  }
  return parsed.data;
}

export const fetchAdminProducts = async (page = 1): Promise<ProductsPageResponse> => {
  const response = await getAdminProducts(page);
  return validate(ProductsPageResponseSchema, response.data, "fetchAdminProducts");
};

export const fetchAllProducts = async (): Promise<AllProductsResponse> => {
  const response = await getAllProducts();
  return validate(AllProductsResponseSchema, response.data, "fetchAllProducts");
};

export const fetchProductsByPage = async (page = 1): Promise<ProductsPageResponse> => {
  const response = await getProductsByPage(page);
  return validate(ProductsPageResponseSchema, response.data, "fetchProductsByPage");
};

export const createAdminProduct = async (data: unknown): Promise<BaseResponse> => {
  const response = await createProduct(data);
  return validate(BaseResponseSchema, response.data, "createAdminProduct");
};

export const updateAdminProduct = async (id: string, data: unknown): Promise<BaseResponse> => {
  const response = await updateProduct(id, data);
  return validate(BaseResponseSchema, response.data, "updateAdminProduct");
};

export const removeAdminProduct = async (id: string): Promise<BaseResponse> => {
  const response = await deleteProduct(id);
  return validate(BaseResponseSchema, response.data, "removeAdminProduct");
};
