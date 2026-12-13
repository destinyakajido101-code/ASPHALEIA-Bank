
import { createSlice } from "@reduxjs/toolkit";

// Get previously saved beneficiaries
const savedBeneficiaries = JSON.parse(
    localStorage.getItem("asphaleiaBeneficiaries") || "[]"
);

const initialState = {
    beneficiaries: savedBeneficiaries
};

const beneficiarySlice = createSlice({
    name: "beneficiary",
    initialState,

    reducers: {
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

            // Save beneficiaries in the browser
            localStorage.setItem(
                "asphaleiaBeneficiaries",
                JSON.stringify(state.beneficiaries)
            );
        }
    }
});

export const { addBeneficiary } = beneficiarySlice.actions;

export default beneficiarySlice.reducer;
