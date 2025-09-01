import { configureStore } from "@reduxjs/toolkit";
import basket from "./basket.slice";
import wishlist from "./wishlist.slice"; 

export const store = configureStore({
  reducer: {
    basket,
    wishlist,
  },
});
