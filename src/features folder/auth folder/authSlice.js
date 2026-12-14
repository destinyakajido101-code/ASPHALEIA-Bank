
import { createSlice } from "@reduxjs/toolkit";

// Get all registered accounts
const savedAccounts = JSON.parse(
    localStorage.getItem("asphaleiaAccounts") || "[]"
);

// Migrate the old single account if one exists
const oldAccount = JSON.parse(
    localStorage.getItem("asphaleiaAccount") || "null"
);

if (oldAccount) {
    const accountExists = savedAccounts.some(
        (user) => user.email === oldAccount.email
    );

    if (!accountExists) {
        savedAccounts.push(oldAccount);

        localStorage.setItem(
            "asphaleiaAccounts",
            JSON.stringify(savedAccounts)
        );
    }
}

// Get the current login session
const savedSession = localStorage.getItem("asphaleiaSession");

const initialState = {
    user: savedSession ? JSON.parse(savedSession) : null
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        login: (state, action) => {
            state.user = action.payload;

            localStorage.setItem(
                "asphaleiaSession",
                JSON.stringify(action.payload)
            );
        },

        logout: (state) => {
            state.user = null;

            localStorage.removeItem("asphaleiaSession");
        },

        
     updateProfile: (state, action) => {
       // Keep the old email before updating the profile
      const oldEmail = state.user.email;

      // Update the logged-in user's information
     state.user = {
        ...state.user,
        ...action.payload
      };

      // Save the updated login session
     localStorage.setItem(
        "asphaleiaSession",
        JSON.stringify(state.user)
     );

      // Get all registered accounts
     const accounts = JSON.parse(
        localStorage.getItem("asphaleiaAccounts") || "[]"
     );

     // Find the account using its OLD email
     const updatedAccounts = accounts.map((account) =>
        account.email === oldEmail
            ? { ...account, ...action.payload }
            : account
     );

     localStorage.setItem(
        "asphaleiaAccounts",
        JSON.stringify(updatedAccounts)
     );
     }

    }
});

export const { login, logout, updateProfile } = authSlice.actions;

export default authSlice.reducer;
