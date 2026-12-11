
import { createSlice } from "@reduxjs/toolkit";

// Get previously saved transactions
const savedTransactions = JSON.parse(
    localStorage.getItem("asphaleiaTransactions") || "[]"
);

const transactionSlice = createSlice({

    name: "transactions",

    initialState: {
        list: savedTransactions
    },

    reducers: {

        addTransaction: (state, action) => {
            state.list.unshift(action.payload);
        }

    }

});

export const { addTransaction } = transactionSlice.actions;

export default transactionSlice.reducer;
