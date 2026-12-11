import { FaCrown } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import vaultImage from "../../assets folder/luxury-vault.jpg";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { login } from "../../features folder/auth folder/authSlice";

function Login() {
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
      const savedUser = JSON.parse(localStorage.getItem("asphaleiaAccount"));

      if (
        savedUser &&
        savedUser.email === values.email &&
        savedUser.password === values.password
      ) {
        const userWithBanking = {
          ...savedUser,
          balance: savedUser.balance ?? 0,
          totalReceived: savedUser.totalReceived ?? 0,
          totalTransferred: savedUser.totalTransferred ?? 0,
        };

        localStorage.setItem(
          "asphaleiaAccount",
          JSON.stringify(userWithBanking),
        );

        dispatch(login(userWithBanking));
        alert("Login successful!");
        navigate("/dashboard");
      } else {
        alert("Invalid email or password");
      }
    },
  });

  return (
    <div className="login-page">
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
            Experience banking without boundaries. Your financial journey begins
            here.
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
  );
}

export default Login;
