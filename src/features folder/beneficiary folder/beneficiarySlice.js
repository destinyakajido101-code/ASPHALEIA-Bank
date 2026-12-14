
import { createSlice } from "@reduxjs/toolkit";

// Get the currently logged-in user
const savedSession = JSON.parse(
    localStorage.getItem("asphaleiaSession") || "null"
);

// Create a separate storage key for each user
const beneficiaryKey = savedSession
    ? `asphaleiaBeneficiaries_${savedSession.email}`
    : "asphaleiaBeneficiaries_guest";

// Load this user's beneficiaries
const savedBeneficiaries = JSON.parse(
    localStorage.getItem(beneficiaryKey) || "[]"
);

const initialState = {
    beneficiaries: savedBeneficiaries
};

const beneficiarySlice = createSlice({
    name: "beneficiary",
    initialState,

    reducers: {
        // Load beneficiaries when another user logs in
        setBeneficiaries: (state, action) => {
            state.beneficiaries = action.payload;
        },

        addBeneficiary: (state, action) => {
            const newBeneficiary = action.payload;

            const existingIndex = state.beneficiaries.findIndex(
                (beneficiary) =>
                    beneficiary.accountNumber === newBeneficiary.accountNumber &&
                    beneficiary.bank === newBeneficiary.bank
            );

            if (existingIndex !== -1) {
                state.beneficiaries.splice(existingIndex, 1);
            }

            state.beneficiaries.unshift(newBeneficiary);

            // Get the currently logged-in user
            const session = JSON.parse(
                localStorage.getItem("asphaleiaSession") || "null"
            );

            // Save under that user's email
            if (session) {
                const userBeneficiaryKey =
                    `asphaleiaBeneficiaries_${session.email}`;

                localStorage.setItem(
                    userBeneficiaryKey,
                    JSON.stringify(state.beneficiaries)
                );
            }
        }
    }
});

export const { addBeneficiary, setBeneficiaries } =
    beneficiarySlice.actions;

export default beneficiarySlice.reducer;
