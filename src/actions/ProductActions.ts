import api from "../config/api";
import { manageAPICall } from "./CommonCrudAction";
export const productList = async (data: any, callback: any) => {
  manageAPICall(api.productList.url, api.productList.method, data, callback);
};

export const detailProduct = async (data: any, callback: any) => {
  manageAPICall(
    `${api.detailProduct.url}/${data}`,
    api.detailProduct.method,
    data,
    callback,
  );
};
export const editProduct = async (data: any, callback: any) => {
  manageAPICall(api.editProduct.url, api.editProduct.method, data, callback);
};

export const deleteProduct = async (
  productId: number,
  callback:any
) => {
  manageAPICall(`/products/${productId}`, "DELETE", {},callback);
};