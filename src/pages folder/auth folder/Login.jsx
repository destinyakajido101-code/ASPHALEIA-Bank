import { FaCrown } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import vaultImage from "../../assets folder/luxury-vault.jpg";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { useState } from "react";
import Notification from "../../components folder/notification folder/Notification";
import { login } from "../../features folder/auth folder/authSlice";
import { setTransactions } from "../../features folder/transaction folder/transactionSlice";
import { setBeneficiaries } from "../../features folder/beneficiary folder/beneficiarySlice";
import AuthLoader from "../../components folder/common folder/AuthLoader";
import generateCardNumber from "../../utils folder/generateCardNumber";


function Login() {
  const [showNotification, setShowNotification] = useState(false);

  // Controls whether the ASPHALEIA loader is visible
  const [loading, setLoading] = useState(false);

  const [notificationData, setNotificationData] = useState({
    type: "",
    title: "",
    message: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),

    password: Yup.string().required("Password is required"),
  });

  const myformik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: validationSchema,

    onSubmit: (values) => {
      // Get all registered accounts
      const savedAccounts = JSON.parse(
        localStorage.getItem("asphaleiaAccounts") || "[]",
      );

      // Find the account matching the entered email
      const savedUser = savedAccounts.find(
        (user) =>
          user.email.toLowerCase() === values.email.trim().toLowerCase(),
      );

      if (savedUser && savedUser.password === values.password) {
        const userWithBanking = {
  ...savedUser,
  cardNumber:
    savedUser.cardNumber ||
    generateCardNumber(
      savedAccounts.map((user) => user.cardNumber).filter(Boolean)
    ),
  balance: savedUser.balance ?? 0,
  totalReceived: savedUser.totalReceived ?? 0,
  totalTransferred: savedUser.totalTransferred ?? 0,
};

        // Update the account in the saved accounts array
        const updatedAccounts = savedAccounts.map((user) =>
          user.email === savedUser.email ? userWithBanking : user,
        );

        localStorage.setItem(
          "asphaleiaAccounts",
          JSON.stringify(updatedAccounts),
        );

        // Save the currently logged-in user through Redux
        dispatch(login(userWithBanking));

        // Load this user's transactions
        const transactionKey = `asphaleiaTransactions_${userWithBanking.email}`;

        const savedTransactions = JSON.parse(
          localStorage.getItem(transactionKey) || "[]",
        );

        dispatch(setTransactions(savedTransactions));

        // Load this user's beneficiaries
        const beneficiaryKey = `asphaleiaBeneficiaries_${userWithBanking.email}`;

        const savedBeneficiaries = JSON.parse(
          localStorage.getItem(beneficiaryKey) || "[]",
        );

        dispatch(setBeneficiaries(savedBeneficiaries));

        setNotificationData({
          type: "success",
          title: "Login Successful",
          message: "Welcome back to ASPHALEIA Bank. Your account awaits you.",
        });

        setShowNotification(true);
      } else {
        setNotificationData({
          type: "error",
          title: "Login Failed",
          message:
            "The email or password you entered is incorrect. Please try again.",
        });

        setShowNotification(true);
      }
    },
  });

  return (
    <>
      {loading && (
        <AuthLoader message="Welcome back to ASPHALEIA. Preparing your secure dashboard..." />
      )}

      <div className="login-page">
        <Notification
          isOpen={showNotification}
          type={notificationData.type}
          title={notificationData.title}
          message={notificationData.message}
          onClose={() => {
            setShowNotification(false);

            if (notificationData.type === "success") {
              setLoading(true);

              setTimeout(() => {
                navigate("/dashboard");
              }, 2000);
            }
          }}
        />

        {/* Left side - Branding */}
        <div className="login-brand-panel">
          <div className="login-brand">
            <FaCrown />

            <h1>ASPHALEIA</h1>

            <p>Your wealth. Your world. Your security.</p>
          </div>

          <div className="login-vault-image">
            <img src={vaultImage} alt="Luxury ASPHALEIA bank vault" />
          </div>

          <div className="login-welcome">
            <h2>Welcome to a world of financial excellence.</h2>

            <p>
              Experience banking without boundaries. Your financial journey
              begins here.
            </p>
          </div>
        </div>

        {/* Right side - Login form */}
        <div className="login-form-panel">
          <div className="login-form-content">
            <h2>Sign In</h2>

            <p>Welcome back. Please enter your details.</p>

            <form onSubmit={myformik.handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={myformik.values.email}
                  onChange={myformik.handleChange}
                />

                {myformik.touched.email && myformik.errors.email && (
                  <small className="text-danger">{myformik.errors.email}</small>
                )}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={myformik.values.password}
                  onChange={myformik.handleChange}
                />

                {myformik.touched.password && myformik.errors.password && (
                  <small className="text-danger">
                    {myformik.errors.password}
                  </small>
                )}
              </div>

              <div className="forgot-password">
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>

              <button type="submit">Sign In</button>
            </form>

            <p className="create-account">
              Don't have an account?
              <Link to="/register"> Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
