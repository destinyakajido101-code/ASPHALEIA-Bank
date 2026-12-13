
import { FaCheck, FaExclamationTriangle, FaTimes } from "react-icons/fa";
import "./Notification.css";

function Notification({ isOpen, type, title, message, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="notification-overlay">
      <div className="notification-box">

        <button
          className="notification-close"
          onClick={onClose}
        >
          <FaTimes />
        </button>

        <div className={`notification-icon ${type}`}>
          {type === "success" ? (
            <FaCheck />
          ) : (
            <FaExclamationTriangle />
          )}
        </div>

        <h2>{title}</h2>

        <p>{message}</p>

        <button
          className="notification-button"
          onClick={onClose}
        >
          Continue
        </button>

      </div>
    </div>
  );
}

export default Notification;
