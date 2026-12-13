import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { updateProfile } from "../../features folder/auth folder/authSlice";
import { addTransaction } from "../../features folder/transaction folder/transactionSlice";
import { addBeneficiary } from "../../features folder/beneficiary folder/beneficiarySlice";

import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

import "./Transfer.css";

function Transfer() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [accountNumber, setAccountNumber] = useState("");
  const [bank, setBank] = useState("");
  const [accountName, setAccountName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [step, setStep] = useState("form");
  const [errors, setErrors] = useState({});
  const [reviewMessage, setReviewMessage] = useState("");

  const balance = Number(user?.balance || 0);
  const transferAmount = Number(amount);

  const formattedAmount = transferAmount.toLocaleString("en-NG");

  const bankName = {
    access: "Access Bank",
    gtbank: "GTBank",
    zenith: "Zenith Bank",
    uba: "UBA",
  };

  const handleContinue = (e) => {
    e.preventDefault();

    // Store all validation errors here
    const newErrors = {};

    if (!/^\d{10}$/.test(accountNumber)) {
      newErrors.accountNumber = "Enter a valid 10-digit account number.";
    }

    if (!bank) {
      newErrors.bank = "Please select a bank.";
    }

    if (!accountName.trim()) {
      newErrors.accountName = "Please enter the recipient's name.";
    }

    if (!amount || !Number.isFinite(transferAmount) || transferAmount <= 0) {
      newErrors.amount = "Enter a valid amount greater than zero.";
    } else if (transferAmount > balance) {
      newErrors.amount = "Insufficient balance. You do not have enough funds.";
    }

    // Display all errors together
    setErrors(newErrors);

    // Stop if there is at least one error
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // No errors: continue to review
    setReviewMessage("");
    setStep("review");
  };

  const clearError = (field) => {
    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: "",
    }));
  };

  const handleConfirmTransfer = () => {
    const newTransaction = {
      id: Date.now(),
      type: "transfer",
      description: description.trim() || `Transfer to ${accountName}`,
      amount: transferAmount,
      date: new Date().toISOString(),
      status: "Completed",

      recipientName: accountName,
      bank: bankName[bank],
      accountNumber: accountNumber,

      reference: `ASP-${Date.now()}`,
      fee: 0,
    };

    // 1. Deduct money from the account balance
    dispatch(
      updateProfile({
        balance: balance - transferAmount,
      }),
    );

    // 2. Add the transaction to Redux
    dispatch(addTransaction(newTransaction));

    // 3. Save the transaction in localStorage
    const savedTransactions = JSON.parse(
      localStorage.getItem("asphaleiaTransactions") || "[]",
    );

    localStorage.setItem(
      "asphaleiaTransactions",
      JSON.stringify([newTransaction, ...savedTransactions]),
    );

    // 4. Save the recipient as a beneficiary
    dispatch(
      addBeneficiary({
        id: Date.now(),
        fullname: accountName,
        bank: bankName[bank],
        accountNumber: accountNumber,
      }),
    );

    // 5. Open the receipt page
    navigate("/transfer-receipt", {
      state: {
        transaction: newTransaction,
      },
    });
  };

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-xl-2 sidebar-column">
          <Sidebar />
        </div>

        <div className="col-xl-10 dashboard-main">
          <Header />

          <div className="transfer-content">
            <div className="transfer-heading">
              <h2>{step === "form" ? "Make a Transfer" : "Review Transfer"}</h2>

              <p>
                {step === "form"
                  ? "Send money securely with ASPHALEIA."
                  : "Please check your transfer details before confirming."}
              </p>
            </div>

            <div className="transfer-balance">
              <p>Available Balance</p>
              <h3>₦{balance.toLocaleString("en-NG")}</h3>
            </div>

            {step === "form" ? (
              <form className="transfer-form" onSubmit={handleContinue}>
                <h4>Recipient Details</h4>

                <div>
                  <label>Account Number</label>
                  <input
                    type="text"
                    placeholder="Enter 10-digit account number"
                    value={accountNumber}
                    maxLength="10"
                    onChange={(e) => {
                      setAccountNumber(e.target.value);
                      clearError("accountNumber");
                    }}
                  />
                  {errors.accountNumber && (
                    <p className="transfer-error">{errors.accountNumber}</p>
                  )}
                </div>

                <div>
                  <label>Select Bank</label>
                  <select
                    value={bank}
                    onChange={(e) => {
                      setBank(e.target.value);
                      clearError("bank");
                    }}
                  >
                    <option value="" disabled>
                      Choose a bank
                    </option>
                    <option value="access">Access Bank</option>
                    <option value="gtbank">GTBank</option>
                    <option value="zenith">Zenith Bank</option>
                    <option value="uba">UBA</option>
                    <option value="Opay">Opay</option>
                    <option value="Moniepoint">Moniepoint</option>
                    <option value="Palmpay">Palmpay</option>
                    <option value="Palmpay">Palmpay</option>
                    <option value="Kuda">Kuda</option>
                  </select>
                  {errors.bank && (
                    <p className="transfer-error">{errors.bank}</p>
                  )}
                </div>

                <div>
                  <label>Account Name</label>
                  <input
                    type="text"
                    placeholder="Enter recipient's name"
                    value={accountName}
                    onChange={(e) => {
                      setAccountName(e.target.value);
                      clearError("accountName");
                    }}
                  />
                  {errors.accountName && (
                    <p className="transfer-error">{errors.accountName}</p>
                  )}
                </div>

                <div>
                  <label>Amount</label>
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      clearError("amount");
                    }}
                  />
                  {errors.amount && (
                    <p className="transfer-error">{errors.amount}</p>
                  )}
                </div>

                <div>
                  <label>Description</label>
                  <input
                    type="text"
                    placeholder="What is this transfer for?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <button type="submit">Continue</button>
              </form>
            ) : (
              <div className="transfer-form transfer-review">
                <h4>Transfer Summary</h4>

                <div className="review-detail">
                  <span>Recipient Name</span>
                  <strong>{accountName}</strong>
                </div>

                <div className="review-detail">
                  <span>Bank</span>
                  <strong>{bankName[bank]}</strong>
                </div>

                <div className="review-detail">
                  <span>Account Number</span>
                  <strong>{accountNumber}</strong>
                </div>

                <div className="review-detail">
                  <span>Amount</span>
                  <strong>₦{formattedAmount}</strong>
                </div>

                <div className="review-detail">
                  <span>Description</span>
                  <strong>{description || "No description"}</strong>
                </div>

                <div className="review-detail">
                  <span>Transfer Fee</span>
                  <strong>₦0.00 (Demo)</strong>
                </div>

                <div className="review-detail">
                  <span>Total</span>
                  <strong>₦{formattedAmount}</strong>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setStep("form");
                  }}
                >
                  Go Back and Edit
                </button>

                <button type="button" onClick={handleConfirmTransfer}>
                  Confirm Transfer
                </button>

                {reviewMessage && (
                  <p className="transfer-error">{reviewMessage}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

export default Transfer;
