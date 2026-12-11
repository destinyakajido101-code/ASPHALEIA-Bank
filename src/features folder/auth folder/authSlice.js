
import { createSlice } from "@reduxjs/toolkit";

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
    state.user = {
        ...state.user,
        ...action.payload
    };

    localStorage.setItem(
        "asphaleiaSession",
        JSON.stringify(state.user)
    );

    const savedAccount = localStorage.getItem("asphaleiaAccount");

    if (savedAccount) {
        const account = JSON.parse(savedAccount);

        localStorage.setItem(
            "asphaleiaAccount",
            JSON.stringify({
                ...account,
                ...action.payload
            })
        );
    }
},
    }
});

export const { login, logout, updateProfile } = authSlice.actions;

export default authSlice.reducer;
