
import {
    FaUserCircle,
    FaPlus,
    FaArrowRight
} from "react-icons/fa";

function RecentContacts() {

    return (

        <section className="recent-contacts">

            {/* Heading */}
            <div className="contacts-heading">

                <div>
                    <h3>Recent Contacts</h3>
                    <p>Your frequently used beneficiaries.</p>
                </div>

                <button>
                    View All
                    <FaArrowRight />
                </button>

            </div>

            {/* Contact list */}
            <div className="contacts-list">

                <div className="contact-item">
                    <FaUserCircle className="contact-avatar" />

                    <div>
                        <h5>Rosemary Akajido</h5>
                        <p>Access Bank</p>
                    </div>
                </div>

                <div className="contact-item">
                    <FaUserCircle className="contact-avatar" />

                    <div>
                        <h5>Big Lion Elvis</h5>
                        <p>GTBank</p>
                    </div>
                </div>

                <div className="contact-item">
                    <FaUserCircle className="contact-avatar" />

                    <div>
                        <h5>Boniface Akajido</h5>
                        <p>Zenith Bank</p>
                    </div>
                </div>

                <div className="contact-item">
                    <FaUserCircle className="contact-avatar" />

                    <div>
                        <h5>Solomon Akajido</h5>
                        <p>UBA</p>
                    </div>
                </div>

            </div>

            {/* Add beneficiary */}
            <button className="add-contact-btn">
                <FaPlus />
                Add New Beneficiary
            </button>

        </section>

    );

}

export default RecentContacts;
