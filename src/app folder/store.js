
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features folder/auth folder/authSlice";
import themeReducer from "../features folder/theme folder/themeSlice";
import transactionReducer from "../features folder/transaction folder/transactionSlice";



const store = configureStore({

    reducer: {
         auth: authReducer,
         theme: themeReducer,
          transactions: transactionReducer
    }

});

export default store;
