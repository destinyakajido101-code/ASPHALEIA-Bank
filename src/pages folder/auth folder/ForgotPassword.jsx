import { FaCrown } from "react-icons/fa";
import { Link } from "react-router-dom";
import vaultImage from "../../assets folder/luxury-vault.jpg";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

function ForgotPassword() {
  // STEP 1: Create state
  const [submitted, setSubmitted] = useState(false);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),
  });

  const myFormik = useFormik({
    initialValues: {
      email: "",
    },

    validationSchema: validationSchema,

    onSubmit: (values) => {
      console.log(values);
      setSubmitted(true);
    },
  });

  return (
    <div className="login-page">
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
          <h2>Your financial security matters.</h2>
          <p>
            Recover access to your account securely and continue your financial
            journey with ASPHALEIA.
          </p>
        </div>
      </div>

      <div className="login-form-panel">
        <div className="login-form-content">
          <h2>Forgot Password?</h2>

          <p>
            Enter your registered email address to begin recovering your
            account.
          </p>

          <form onSubmit={myFormik.handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your registered email"
                value={myFormik.values.email}
                onChange={myFormik.handleChange}
                onBlur={myFormik.handleBlur}
              />
              {myFormik.touched.email && myFormik.errors.email && (
                <small className="text-danger">{myFormik.errors.email}</small>
              )}
            </div>

            <button type="submit">Reset Password</button>
          </form>

          {submitted && (
            <p className="success-message">
              If an account exists with this email, password recovery
              instructions will be sent.
            </p>
          )}

          <p className="create-account">
            Remember your password?
            <Link to="/login"> Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
