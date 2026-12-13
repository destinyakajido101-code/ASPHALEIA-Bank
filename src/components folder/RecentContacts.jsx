import { FaUserCircle, FaPlus, FaArrowRight } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function RecentContacts() {
  const beneficiaries = useSelector((state) => state.beneficiary.beneficiaries);
    const navigate = useNavigate();

  return (
    <section className="recent-contacts">
      {/* Heading */}
      <div className="contacts-heading">
        <div>
          <h3>Recent Contacts</h3>
          <p>Your frequently used beneficiaries.</p>
        </div>

        <button onClick={() => navigate("/contacts")}>
          View All
          <FaArrowRight />
        </button>
      </div>

      {/* Contact list */}

      <div className="contacts-list">
        {beneficiaries.length > 0 ? (
          beneficiaries.slice(0,3).map((person) => (
            <div className="contact-item" key={person.id}>
              <FaUserCircle className="contact-avatar" />

              <div>
                <h5>{person.fullname}</h5>
                <p>{person.bank}</p>
                <p>{person.accountNumber}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No recent beneficiaries yet.</p>
        )}
      </div>

     
    </section>
  );
}

export default RecentContacts;
