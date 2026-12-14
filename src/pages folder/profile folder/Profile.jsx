import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../../features folder/auth folder/authSlice";
import { useState, useRef } from "react";
import Sidebar from "../../components folder/layout folder/Sidebar.jsx";
import Header from "../../components folder/layout folder/Header.jsx";
import BottomNav from "../../components folder/layout folder/BottomNav.jsx";
import { toggleTheme } from "../../features folder/theme folder/themeSlice";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features folder/auth folder/authSlice";
import { setTransactions } from "../../features folder/transaction folder/transactionSlice";
import { setBeneficiaries } from "../../features folder/beneficiary folder/beneficiarySlice";
import AuthLoader from "../../components folder/common folder/AuthLoader";
import Notification from "../../components folder/notification folder/Notification";




function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const fileInputRef = useRef(null);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const darkMode = useSelector((state) => state.theme.darkMode);

  const [notifications, setNotifications] = useState(true);
  const [showNotification, setShowNotification] = useState(false);

  const [notificationData, setNotificationData] = useState({
  type: "",
  title: "",
  message: "",
});

const showProfileNotification = (type, title, message) => {
  setNotificationData({
    type,
    title,
    message,
  });

  setShowNotification(true);
};

  const [passwordMode, setPasswordMode] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  const handlePasswordSave = () => {
    if (passwordData.currentPassword !== user.password) {
     showProfileNotification(
  "error",
  "Password Verification Failed",
  "The current password you entered is incorrect. Please try again.",
);
      return;
    }
    if (passwordData.newPassword.length < 8) {
      showProfileNotification(
  "error",
  "Password Too Short",
  "Your new password must contain at least 8 characters for your account security.",
);
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
     showProfileNotification(
  "error",
  "Passwords Do Not Match",
  "Your new password and confirmation password are different. Please check them.",
);
      return;
    }
    dispatch(
      updateProfile({
        password: passwordData.newPassword,
      }),
    );
    showProfileNotification(
  "success",
  "Password Updated",
  "Your account password has been successfully updated. Your security remains our priority.",
);

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setPasswordMode(false);
  };

  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    fullname: user.fullname,
    email: user.email,
    phone: user.phone || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSave = () => {
    const newEmail = formData.email.trim().toLowerCase();
    const oldEmail = user.email.trim().toLowerCase();

    // Check that the email is valid
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      showProfileNotification(
  "error",
  "Invalid Email Address",
  "Please enter a valid email address before saving your profile.",
);
      return;
    }

    // Get all registered accounts
    const accounts = JSON.parse(
      localStorage.getItem("asphaleiaAccounts") || "[]",
    );

    // Check whether another account already uses this email
    const emailExists = accounts.some(
      (account) =>
        account.email.toLowerCase() === newEmail &&
        account.email.toLowerCase() !== oldEmail,
    );

    if (emailExists) {
     showProfileNotification(
  "error",
  "Email Already Registered",
  "This email address is already associated with another ASPHALEIA account. Please use a different email.",
);
      return;
    }

    // If the email changes, move the user's saved data to the new email key
    if (oldEmail !== newEmail) {
      const storageKeys = [
        "asphaleiaTransactions",
        "asphaleiaBeneficiaries",
        "asphaleiaPoints",
        "asphaleiaRedeemedRewards",
      ];

      storageKeys.forEach((key) => {
        const oldKey = `${key}_${oldEmail}`;
        const newKey = `${key}_${newEmail}`;

        const savedData = localStorage.getItem(oldKey);

        if (savedData !== null) {
          localStorage.setItem(newKey, savedData);
          localStorage.removeItem(oldKey);
        }
      });
    }

    // Save the updated profile
    dispatch(
      updateProfile({
        ...formData,
        email: newEmail,
      }),
    );

    setFormData({
      ...formData,
      email: newEmail,
    });

    setEditMode(false);

    showProfileNotification(
  "success",
  "Profile Updated",
  "Your personal information has been successfully updated. Your account details are now up to date.",
);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        dispatch(
          updateProfile({
            profilePicture: reader.result,
          }),
        );
      };

      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    setTimeout(() => {
      dispatch(setTransactions([]));
      dispatch(setBeneficiaries([]));
      dispatch(logout());

      navigate("/login");
    }, 3000);
  };

  return (
    <div className="container-fluid">
      <Notification
  isOpen={showNotification}
  type={notificationData.type}
  title={notificationData.title}
  message={notificationData.message}
  onClose={() => setShowNotification(false)}
/>
      {logoutLoading && (
        <AuthLoader message="You are securely logging out of ASPHALEIA..." />
      )}
      <div className="row">
        <div className="col-xl-2 sidebar-column">
          <Sidebar />
        </div>

        <div className="col-xl-10 dashboard-main">
          <Header />

          <div className="profile-content">
            <h1>My Profile</h1>
            <p>Manage your personal details and account security.</p>

            <div className="profile-identity">
              <div className="profile-avatar">
                {user.profilePicture ? (
                  <img src={user.profilePicture} alt="Profile" />
                ) : (
                  user.fullname.charAt(0)
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                style={{ display: "none" }}
              />

              <div className="profile-identity-info">
                <h2>{user.fullname}</h2>
                <p>Platinum Member</p>
                <span>Verified Account</span>
              </div>

              <button onClick={() => fileInputRef.current.click()}>
                Change Photo
              </button>
            </div>

            <div className="profile-info-card">
              <div className="profile-card-heading">
                <h3>Personal Information</h3>
                <p>Your personal account details</p>
                <button onClick={() => setEditMode(true)}>Edit Profile</button>
              </div>

              <div className="profile-info-grid">
                <div className="profile-info-item">
                  <label>Full Name</label>

                  {editMode ? (
                    <input
                      type="text"
                      name="fullname"
                      value={formData.fullname}
                      onChange={handleChange}
                    />
                  ) : (
                    <p>{user.fullname}</p>
                  )}
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-item">
                    <label>Email Address</label>

                    {editMode ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    ) : (
                      <p>{user.email}</p>
                    )}
                  </div>
                </div>

                <div className="profile-info-item">
                  <label>Phone Number</label>

                  {editMode ? (
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  ) : (
                    <p>{user.phone || "Not provided"}</p>
                  )}
                </div>
                {editMode && (
                  <div className="profile-edit-actions">
                    <button onClick={() => setEditMode(false)}>Cancel</button>

                    <button onClick={handleSave}>Save Changes</button>
                  </div>
                )}
              </div>
            </div>

            <div className="profile-security-card">
              <div className="profile-card-heading">
                <h3>Account Security</h3>
                <p>Manage your password and account security.</p>
              </div>
              <button onClick={() => setPasswordMode(true)}>
                Change Password
              </button>
              {passwordMode && (
                <div className="password-form">
                  <div className="profile-info-item">
                    <label>Current Password</label>
                    <input
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>

                  <div className="profile-info-item">
                    <label>New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>

                  <div className="profile-info-item">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>

                  <button onClick={handlePasswordSave}>Update Password</button>

                  <button onClick={() => setPasswordMode(false)}>Cancel</button>
                </div>
              )}
            </div>

            <div className="profile-settings">
              <div className="profile-settings-heading">
                <h3>Preferences & Settings</h3>
                <p>Manage your account preferences.</p>
              </div>

              <div className="settings-item">
                <div>
                  <h4>Appearance</h4>
                  <p>Switch between light and dark mode.</p>
                </div>

                <button onClick={() => dispatch(toggleTheme())}>
                  {darkMode ? "Dark Mode" : "Light Mode"}
                </button>
              </div>

              <div className="settings-item">
                <div>
                  <h4>Notifications</h4>
                  <p>Receive updates about your account.</p>
                </div>

                <button onClick={() => setNotifications(!notifications)}>
                  {notifications ? "On" : "Off"}
                </button>
              </div>
            </div>

            <div className="profile-info-card bank-account-info">
              <div className="profile-card-heading">
                <h3>Bank Account Information</h3>
                <p>Your ASPHALEIA banking details.</p>
              </div>

              <div className="profile-info-grid">
                <div className="profile-info-item">
                  <label>Account Name</label>
                  <p>{user?.fullname || "Not available"}</p>
                </div>

                <div className="profile-info-item">
                  <label>Account Number</label>
                  <p>{user?.accountNumber || "Not available"}</p>
                </div>

                <div className="profile-info-item">
                  <label>Bank Name</label>
                  <p>{user?.bankName || "Not available"}</p>
                </div>

                <div className="profile-info-item">
                  <label>Account Type</label>
                  <p>{user?.accountType || "Not available"}</p>
                </div>

                <div className="profile-info-item">
                  <label>Account Status</label>
                  <p>{user?.accountStatus || "Not available"}</p>
                </div>
              </div>
            </div>

            <div className="profile-logout">
              <button onClick={handleLogout} disabled={logoutLoading}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

export default Profile;
