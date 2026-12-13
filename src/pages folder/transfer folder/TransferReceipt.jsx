
import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toPng } from "html-to-image";

import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

import "./TransferReceipt.css";

function TransferReceipt() {

    const receiptRef = useRef(null);

    const location = useLocation();
    const navigate = useNavigate();

    const transaction = location.state?.transaction;

    // Protect the page if someone opens it without a transaction
    if (!transaction) {
        return (
            <div>
                <h2>No transaction receipt found.</h2>
                <button onClick={() => navigate("/dashboard")}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

   
const downloadReceipt = async () => {
    const receipt = receiptRef.current;

    if (!receipt) return;

    try {
        // Get the complete dimensions of the receipt
        const fullHeight = receipt.scrollHeight;
        const fullWidth = receipt.scrollWidth;

        const image = await toPng(receipt, {
            pixelRatio: 2,
            backgroundColor: "#ffffff",

            // Capture the entire receipt
            width: fullWidth,
            height: fullHeight,
            canvasWidth: fullWidth * 2,
            canvasHeight: fullHeight * 2,

            // Prevent content from being clipped
            style: {
                height: `${fullHeight}px`,
                overflow: "visible"
            }
        });

        const link = document.createElement("a");

        link.download = `ASPHALEIA-Receipt-${transaction.reference}.png`;
        link.href = image;
        link.click();

    } catch (error) {
        console.error("Receipt download failed:", error);
        alert("Unable to download receipt. Please try again.");
    }
};


    const formattedDate = new Date(transaction.date).toLocaleString(
        "en-NG",
        {
            dateStyle: "long",
            timeStyle: "short"
        }
    );

    return (

        <div className="container-fluid">

            <div className="row">

                {/* SIDEBAR */}
                <div className="col-xl-2 sidebar-column">
                    <Sidebar />
                </div>

                {/* MAIN CONTENT */}
                <div className="col-xl-10 dashboard-main">

                    <Header />

                    <div className="receipt-page">

                        <div className="receipt-heading">
                            <h2>Transfer Receipt</h2>
                            <p>Your transaction has been completed successfully.</p>
                        </div>

                        {/* THIS SECTION WILL BECOME THE IMAGE */}
                        <div className="receipt-card" ref={receiptRef}>

                            <div className="receipt-brand">
                                <h2>ASPHALEIA</h2>
                                <span>BANKING WITH CONFIDENCE</span>
                            </div>

                            <div className="receipt-success">
                                <div className="receipt-check">✓</div>
                                <h3>Transfer Successful</h3>
                                <p>Your money has been transferred.</p>
                            </div>

                            <div className="receipt-amount">
                                <span>Amount Transferred</span>

                                <h1>
                                    ₦{Number(transaction.amount).toLocaleString(
                                        "en-NG",
                                        { minimumFractionDigits: 2 }
                                    )}
                                </h1>
                            </div>

                            <div className="receipt-divider"></div>

                            <h4>Transaction Details</h4>

                            <div className="receipt-detail">
                                <span>Recipient Name</span>
                                <strong>{transaction.recipientName}</strong>
                            </div>

                            <div className="receipt-detail">
                                <span>Bank</span>
                                <strong>{transaction.bank}</strong>
                            </div>

                            <div className="receipt-detail">
                                <span>Account Number</span>
                                <strong>{transaction.accountNumber}</strong>
                            </div>

                            <div className="receipt-detail">
                                <span>Description</span>
                                <strong>{transaction.description}</strong>
                            </div>

                            <div className="receipt-detail">
                                <span>Transaction Reference</span>
                                <strong>{transaction.reference}</strong>
                            </div>

                            <div className="receipt-detail">
                                <span>Date and Time</span>
                                <strong>{formattedDate}</strong>
                            </div>

                            <div className="receipt-detail">
                                <span>Transfer Fee</span>
                                <strong>₦0.00</strong>
                            </div>

                            <div className="receipt-divider"></div>

                            <div className="receipt-footer">
                                <p>Thank you for banking with ASPHALEIA.</p>
                                <span>SECURE · SIMPLE · TRUSTED</span>
                            </div>

                        </div>

                        {/* BUTTONS OUTSIDE THE IMAGE */}
                        <div className="receipt-actions">

                            <button
                                className="download-receipt"
                                onClick={downloadReceipt}
                            >
                                Download Receipt
                            </button>

                            <button
                                className="receipt-dashboard"
                                onClick={() => navigate("/dashboard")}
                            >
                                Back to Dashboard
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            <BottomNav />

        </div>

    );

}

export default TransferReceipt;
