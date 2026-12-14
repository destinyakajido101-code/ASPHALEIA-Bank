
import { createSlice } from "@reduxjs/toolkit";

// Get the currently logged-in user
const savedSession = JSON.parse(
    localStorage.getItem("asphaleiaSession") || "null"
);

// Create a separate storage key for each user
const transactionKey = savedSession
    ? `asphaleiaTransactions_${savedSession.email}`
    : "asphaleiaTransactions_guest";

// Load this user's transactions
const savedTransactions = JSON.parse(
    localStorage.getItem(transactionKey) || "[]"
);

const transactionSlice = createSlice({
    name: "transactions",

    initialState: {
        list: savedTransactions
    },

    reducers: {
        // Load another user's transactions into Redux
        setTransactions: (state, action) => {
            state.list = action.payload;
        },

        // Add a new transaction
        addTransaction: (state, action) => {
            state.list.unshift(action.payload);

            // Get the currently logged-in user
            const session = JSON.parse(
                localStorage.getItem("asphaleiaSession") || "null"
            );

            // Save under that user's email
            if (session) {
                const userTransactionKey =
                    `asphaleiaTransactions_${session.email}`;

                localStorage.setItem(
                    userTransactionKey,
                    JSON.stringify(state.list)
                );
            }
        }
    }
});

export const { addTransaction, setTransactions } =
    transactionSlice.actions;

export default transactionSlice.reducer;
