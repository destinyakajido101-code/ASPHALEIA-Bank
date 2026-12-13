
import { Link } from "react-router-dom";

import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import LoyaltyCard from "../../components folder/LoyaltyCard.jsx";
import AccountOverview from "../../components folder/AccountOverview.jsx";
import Transactions from "../../components folder/Transactions.jsx";
import BankCard from "../../components folder/BankCard.jsx";
import RecentContacts from "../../components folder/RecentContacts.jsx";
import SavingsCard from "../../components folder/SavingsCard.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

import "./Dashboard.css"

function Dashboard() {
    return (
        <div className="container-fluid">
            <div className="row">

                {/* SIDEBAR */}
                <div className="col-xl-2 sidebar-column">
                    <Sidebar />
                </div>

                {/* MAIN DASHBOARD */}
                <div className="col-xl-10 dashboard-main">
                    <Header />

                    <div className="row dashboard-content">

                        {/* COLUMN 1 - ACCOUNT OVERVIEW */}
                        <div className="col-md-6 col-xl-4 dashboard-column">
                            <AccountOverview />
                            <LoyaltyCard />
                        </div>

                        {/* COLUMN 2 - TRANSACTIONS AND SAVINGS */}
                        <div className="col-md-6 col-xl-4 dashboard-column">
                            <Transactions />
                            <SavingsCard />
                        </div>

                        {/* COLUMN 3 - BANK CARD AND CONTACTS */}
                        <div className="col-md-12 col-xl-4 dashboard-column">
                            <BankCard />
                            <RecentContacts />
                        </div>

                    </div>

                    {/* BRANCHES AND ABOUT PREVIEWS */}
                    <div className="row dashboard-extra-sections">

                        {/* BRANCHES SECTION */}
                        <div className="col-md-6">
                            <div className="dashboard-info-card">
                                <h4>Our Branches</h4>

                                <p>
                                    Discover our branch information and
                                    explore your personalised ASPHALEIA card.
                                </p>

                                <div className="dashboard-info-buttons">
                                    <Link to="/branches" className="dashboard-info-button">
                                        View Branches
                                    </Link>

                                    <Link to="/branches#atm-card" className="dashboard-info-button">
                                        View Card
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* ABOUT SECTION */}
                        <div className="col-md-6">
                            <div className="dashboard-info-card">
                                <h4>About ASPHALEIA</h4>

                                <p>
                                    Learn about our story, our values, and
                                    our commitment to secure and modern banking.
                                </p>

                                <Link to="/about" className="dashboard-info-button">
                                    Discover More
                                </Link>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            <BottomNav />
        </div>
    );
}

export default Dashboard;
