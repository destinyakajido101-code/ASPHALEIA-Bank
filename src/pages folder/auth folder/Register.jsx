
import { FaCrown } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import vaultImage from "../../assets folder/luxury-vault.jpg";
import { useFormik } from "formik";
import { useState } from "react";
import Notification from "../../components folder/notification folder/Notification";
import AuthLoader from "../../components folder/common folder/AuthLoader";
import * as Yup from "yup";
import generateCardNumber from "../../utils folder/generateCardNumber";




function Register() {
  const [showNotification, setShowNotification] = useState(false);
  const [loading, setLoading] = useState(false);

  const [notificationData, setNotificationData] = useState({
    type: "",
    title: "",
    message: "",
  });

  const navigate = useNavigate();

  const validationSchema = Yup.object({
    fullname: Yup.string()
      .min(3, "Name must contain at least 3 characters")
      .required("Full name is required"),

    phone: Yup.string()
      .required("Phone number is required")
      .min(8, "Phone number must be at least 8 digits"),

    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),

    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Please confirm your password"),
  });

  const myformik = useFormik({
    initialValues: {
      fullname: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: validationSchema,

   
onSubmit: (values) => {
  // Get all registered accounts
  const savedAccounts = JSON.parse(
    localStorage.getItem("asphaleiaAccounts") || "[]"
  );

  // Check whether this email already exists
  const existingUser = savedAccounts.find(
    (user) => user.email.toLowerCase() === values.email.trim().toLowerCase()
  );

  if (existingUser) {
    setNotificationData({
      type: "error",
      title: "Email Already Exists",
      message:
        "This email is already registered. Please use another email.",
    });

    setShowNotification(true);
  } else {
    const newUser = {
      fullname: values.fullname,
      phone: values.phone,
      email: values.email.trim().toLowerCase(),
      password: values.password,

      accountNumber: String(
        Math.floor(1000000000 + Math.random() * 9000000000)
      ),
      cardNumber: generateCardNumber(),

      bankName: "ASPHALEIA Bank",
      accountType: "Savings",
      accountStatus: "Active",

      balance: 0,
      totalReceived: 0,
      totalTransferred: 0,
    };

    // Add the new account to the existing accounts
    savedAccounts.push(newUser);

    // Save all accounts together
    localStorage.setItem(
      "asphaleiaAccounts",
      JSON.stringify(savedAccounts)
    );

    setNotificationData({
      type: "success",
      title: "Account Created Successfully",
      message:
        "Welcome to ASPHALEIA Bank. Your banking journey starts here.",
    });

    setShowNotification(true);
  }
},

  });

  return (
   <>
      {loading && (
        <AuthLoader message="Welcome to ASPHALEIA. Preparing your secure login..." />
      )}

      <div className="register-page">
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
                navigate("/login");
              }, 2000);
            }
          }}
        />

        <div className="register-brand-panel">
          <div className="login-brand">
            <FaCrown />
            <h1>ASPHALEIA</h1>
            <p>Your wealth. Your world. Your security.</p>
          </div>

          <div className="login-vault-image">
            <img src={vaultImage} alt="Luxury ASPHALEIA bank vault" />
          </div>

          <div className="login-welcome">
            <h2>Begin your journey to financial excellence.</h2>
            <p>Create your account and experience banking without boundaries.</p>
          </div>
        </div>

        {/* Right side - Registration form */}
        <div className="register-form-panel">
          
          <div className="register-form-content">


           <Link to="/" className="register-back-home">
               ← Back to Welcome Page
              </Link>

            <h2>Create Account</h2>
            <p>Join ASPHALEIA and experience exceptional banking.</p>
           
            <form onSubmit={myformik.handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullname"
                  placeholder="Enter your full name"
                  value={myformik.values.fullname}
                  onChange={myformik.handleChange}
                />
                {myformik.touched.fullname && myformik.errors.fullname && (
                  <small className="text-danger">
                    {myformik.errors.fullname}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={myformik.values.phone}
                  onChange={myformik.handleChange}
                />

                {myformik.touched.phone && myformik.errors.phone && (
                  <small className="text-danger">{myformik.errors.phone}</small>
                )}
              </div>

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
                  <small className="text-danger">
                    {myformik.errors.email}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={myformik.values.password}
                  onChange={myformik.handleChange}
                />
                {myformik.touched.password && myformik.errors.password && (
                  <small className="text-danger">
                    {myformik.errors.password}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={myformik.values.confirmPassword}
                  onChange={myformik.handleChange}
                />
                {myformik.touched.confirmPassword &&
                  myformik.errors.confirmPassword && (
                    <small className="text-danger">
                      {myformik.errors.confirmPassword}
                    </small>
                  )}
              </div>

              <button type="submit">Create Account</button>
            </form>

            <p>
              Already have an account?
              <Link to="/login"> Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
