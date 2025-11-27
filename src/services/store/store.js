import { configureStore } from "@reduxjs/toolkit";
import { moccoMartApi } from "../api";
import authReducer from "./slices/authSlice.js";

export const store = configureStore({
  reducer: {
    [moccoMartApi.reducerPath]: moccoMartApi.reducer,
  auth : authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(moccoMartApi.middleware),
});


//useSelect -----> get data from reducer   } -> reducer have only two actions/states
//useDispatch ----> send data to reducer

