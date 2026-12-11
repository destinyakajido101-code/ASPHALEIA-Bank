
import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import LoyaltyCard from "../../components folder/LoyaltyCard.jsx";
import AccountOverview from "../../components folder/AccountOverview.jsx";
import Transactions from "../../components folder/Transactions.jsx";
import BankCard from "../../components folder/BankCard.jsx";
import RecentContacts from "../../components folder/RecentContacts.jsx";
import SavingsCard from "../../components folder/SavingsCard.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

function Dashboard() {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-xl-2 sidebar-column">
                    <Sidebar />
                </div>

                <div className="col-xl-10 dashboard-main">
                    <Header />

                    <div className="row dashboard-content">
                        <div className="col-md-6 col-xl-3 dashboard-column">
                            <AccountOverview />
                            <LoyaltyCard />
                        </div>

                        <div className="col-md-6 col-xl-5 dashboard-column">
                            <Transactions />
                        </div>

                        <div className="col-md-12 col-xl-4 dashboard-column">
                            <BankCard />
                            <RecentContacts />
                            <SavingsCard />
                        </div>
                    </div>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}

export default Dashboard;
