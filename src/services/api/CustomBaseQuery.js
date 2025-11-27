// src/redux/api/authApi.js
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout, setCredentials } from "../store/slices/authSlice";
const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:8000/api",
  credentials: "include", // required for cookies
  prepareHeaders: (headers) => {
    return headers;
  },
});

// ---- TOKEN REFRESH LOGIC ----
export const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // If access token expired → try refresh
  if (result?.error?.status === 401) {
    console.log("Access token expired... Refreshing token");

   // FIXED: Correct syntax for refresh request
    const refreshResult = await baseQuery(
      {
        url: "/users/refresh-token",
        method: "POST",
      },
      api,
      extraOptions
    );

    if (refreshResult?.data) {
      // Store new access token
      api.dispatch(
        setCredentials({
          user: refreshResult.data.userData,
        })
      );

      // Retry original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
    }
  }

  return result;
};