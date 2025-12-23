import { configureStore } from "@reduxjs/toolkit";
import { fetchSlice } from "./fetchSlice";


const fetchstore = configureStore({
    reducer: {
fetchdata : fetchSlice.reducer
    },
})
export default fetchstore;
export type RootState = ReturnType<typeof fetchstore.getState>;
export type AppDispatch = typeof fetchstore.dispatch;