const endpoints = {
  productList: { url: "/products", method: "GET" },
  detailProduct: {
    url: "/products",
    method: "POST",
  },
  editProduct: {
    url: "/products",
    method: "PATCH",
  },
  deleteProduct: {
    url: "/products",
    method: "DELETE",
  },
};
export default endpoints;
