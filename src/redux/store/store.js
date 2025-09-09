import { configureStore } from "@reduxjs/toolkit";
import matrixReducer from "../slice/matrixSlice";


const store = configureStore({
    reducer: {
         matrix: matrixReducer,
    },
});

export default store;
