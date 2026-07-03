import { faker } from "@faker-js/faker";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const productsApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3001",
  /*  fetchFn: async (...args) => {
      await new Promise((resolve) => setTimeout(resolve, 3000));

      return fetch(...args);
    },*/
  }),
  endpoints: (builder) => ({
    removeProduct: builder.mutation({
      invalidatesTags: ["Products"],
      query: (product) => ({
        url: `/products/${product.id}`,
        method: "DELETE",
      }),
    }),
    addProduct: builder.mutation({
      invalidatesTags: ["Products"],
      query: (user) => ({
        url: "/products",
        method: "POST",
        body: {
          userId: user.id,
          title: faker.commerce.product(),
        },
      }),
    }),
    fetchProducts: builder.query({
      providesTags: ["Products"],
      query: (user) => ({
        url: "/products",
        params: {
          userId: user.id,
        },
      }),
    }),
  }),
});

export const {
  useFetchProductsQuery,
  useAddProductMutation,
  useRemoveProductMutation,
} = productsApi;
export { productsApi };
