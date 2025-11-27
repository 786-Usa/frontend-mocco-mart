import  {createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './CustomBaseQuery';
export const moccoMartApi = createApi({
  reducerPath: 'mocco-martApi',
  // baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8000/api' }),
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    // Define your endpoints here
    getProducts:builder.query({
      query: () => '/products',
    }),
    getCategories:builder.query({
      query: () => '/categories',
    }),
    createUser:builder.mutation({
      query: (userData) => ({
        url: '/users/register',
        method: 'POST',
        body: userData,
      }),
          }),
      loginUser:builder.mutation({
        query: (loginData) => ({
          url: '/users/login',
          method: 'POST',
          body: loginData,
        })
      }),
      logoutUser:builder.mutation({
        query: () => ({
          url: '/users/logout',
          method: 'POST',
        })
      }),


  }),
})

export const { useGetProductsQuery, useGetCategoriesQuery,useLazyGetProductsQuery,
   useCreateUserMutation, useLoginUserMutation , useLogoutUserMutation} = moccoMartApi;