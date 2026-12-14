import { useState } from "react";
import { FaUserCircle, FaSearch } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";

import "./Contacts.css";

function Contacts() {
  const navigate = useNavigate();

  const beneficiaries = useSelector(
    (state) => state.beneficiary.beneficiaries
  );

  // STEP 1: Create search state FIRST
  const [searchTerm, setSearchTerm] = useState("");

  // STEP 2: Filter beneficiaries AFTER creating search state
  const filteredBeneficiaries = beneficiaries.filter((person) => {
    const searchValue = searchTerm.toLowerCase().trim();

    return (
      (person.fullname || "").toLowerCase().includes(searchValue) ||
      (person.bank || "").toLowerCase().includes(searchValue) ||
      String(person.accountNumber || "").includes(searchValue)
    );
  });

  return (
    <div className="container-fluid contacts-page">
      <div className="row">
        {/* SIDEBAR */}
        <div className="col-xl-2 sidebar-column">
          <Sidebar />
        </div>

        {/* MAIN CONTENT */}
        <div className="col-xl-10 dashboard-main">
          <Header />

          <div className="contacts-page-content">
            {/* PAGE HEADING */}
            <div className="contacts-page-heading">
              <div>
                <h2>My Beneficiaries</h2>
                <p>Manage and view all your saved contacts.</p>
              </div>

              <div className="contacts-count">
                {beneficiaries.length} Saved Contacts
              </div>
            </div>

            {/* SEARCH */}
            <div className="contacts-search">
              <FaSearch />
              <input
                type="text"
                placeholder="Search by name, bank or account number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* CONTACTS LIST */}
               {/* CONTACTS LIST */}
<div className="all-contacts-list">
  {filteredBeneficiaries.length > 0 ? (
    filteredBeneficiaries.map((person) => (
      <div
        className="all-contact-item"
        key={person.id}
        onClick={() =>
          navigate("/transfer", {
            state: {
              beneficiary: person,
            },
          })
        }
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();

            navigate("/transfer", {
              state: {
                beneficiary: person,
              },
            });
          }
        }}
      >
        <FaUserCircle className="all-contact-avatar" />

        <div className="all-contact-info">
          <h5>{person.fullname}</h5>
          <p>{person.bank}</p>
          <p>{person.accountNumber}</p>
        </div>
      </div>
    ))
  ) : (
    <div className="empty-contacts">
      <FaUserCircle />
      <h4>
        {beneficiaries.length === 0
          ? "No beneficiaries yet"
          : "No matching beneficiaries"}
      </h4>
      <p>
        {beneficiaries.length === 0
          ? "Contacts you save when making transfers will appear here."
          : "Try searching with another name, bank or account number."}
      </p>
    </div>
  )}
</div>
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <BottomNav />
    </div>
  );
}

export default Contacts;
