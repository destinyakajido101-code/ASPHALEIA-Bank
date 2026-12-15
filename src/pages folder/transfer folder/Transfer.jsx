import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";

import { updateProfile } from "../../features folder/auth folder/authSlice";
import { addTransaction } from "../../features folder/transaction folder/transactionSlice";
import { addBeneficiary } from "../../features folder/beneficiary folder/beneficiarySlice";

import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";
import TransactionLoader from "../../components folder/transload folder/TransactionLoader.jsx";

import "./Transfer.css";

function Transfer() {
  
  const formatAmount = (value) => {
  let cleanValue = value.replace(/,/g, "").replace(/[^\d.]/g, "");

  const parts = cleanValue.split(".");

  if (parts.length > 2) {
    cleanValue = parts[0] + "." + parts.slice(1).join("");
  }

  const numberParts = cleanValue.split(".");

  numberParts[0] = numberParts[0].replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ","
  );

  return numberParts.join(".");
};


  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [accountNumber, setAccountNumber] = useState("");
  const [bank, setBank] = useState("");
  const [accountName, setAccountName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [step, setStep] = useState("form");
  const [errors, setErrors] = useState({});
  const [reviewMessage, setReviewMessage] = useState("");

  // Controls the transaction loader
  const [loading, setLoading] = useState(false);

  const balance = Number(user?.balance || 0);
  const transferAmount = Number(amount.replace(/,/g, ""));

  const formattedAmount = transferAmount.toLocaleString("en-NG");

  const bankName = {
    access: "Access Bank",
    gtbank: "GTBank",
    zenith: "Zenith Bank",
    uba: "UBA",
    palmpay: "Palmpay",
    moniepoint: "Moniepoint",
    kuda: "Kuda",
    opay: "Opay",
  };
  useEffect(() => {
  const selectedBeneficiary = location.state?.beneficiary;

  if (!selectedBeneficiary) return;

  const bankCodes = {
    "Access Bank": "access",
    GTBank: "gtbank",
    "Zenith Bank": "zenith",
    UBA: "uba",
    Opay: "opay",
    Moniepoint: "moniepoint",
    Palmpay: "palmpay",
    Kuda: "kuda",
  };

  setAccountNumber(String(selectedBeneficiary.accountNumber || ""));
  setAccountName(selectedBeneficiary.fullname || "");
  setBank(bankCodes[selectedBeneficiary.bank] || "");

  setAmount("");
  setDescription("");
  setErrors({});
  setStep("form");
}, [location.state]);

  const handleContinue = (e) => {
    e.preventDefault();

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

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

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
    // Prevent multiple confirmations
    if (loading) return;

    // Show the transaction loader
    setLoading(true);

    // Wait 5 seconds before completing the frontend demonstration
    setTimeout(() => {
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

      // 1. Update the account balance and total transferred
      const newBalance = balance - transferAmount;

      const newTotalTransferred =
        Number(user?.totalTransferred ?? 0) + transferAmount;

      dispatch(
        updateProfile({
          balance: newBalance,
          totalTransferred: newTotalTransferred,
        }),
      );

      // 2. Add the transaction to Redux and the user's localStorage
      dispatch(addTransaction(newTransaction));

      // 3. Save the recipient as a beneficiary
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
    }, 5000);
  };

  return (
    <>
      {loading && <TransactionLoader />}

      <div className="container-fluid">
        <div className="row">
          <div className="col-xl-2 sidebar-column">
            <Sidebar />
          </div>

          <div className="col-xl-10 dashboard-main">
            <Header />

            <div className="transfer-content">
              <div className="transfer-heading">
                <h2>
                  {step === "form" ? "Make a Transfer" : "Review Transfer"}
                </h2>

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
                      <option value="opay">Opay</option>
                      <option value="moniepoint">Moniepoint</option>
                      <option value="palmpay">Palmpay</option>
                      <option value="kuda">Kuda</option>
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
                      type="text"
                      inputMode="decimal"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => {
                        setAmount(formatAmount(e.target.value));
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
                    <strong>₦0.00</strong>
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

                  <button
                    type="button"
                    onClick={handleConfirmTransfer}
                    disabled={loading}
                  >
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
    </>
  );
}

export default Transfer;
