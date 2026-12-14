import "./AuthLoader.css";
function AuthLoader({ message }) {

    return (
        <div id="auth-loader">

            <div id="auth-loader-content">

                <h1>ASPHALEIA</h1>

                <div id="auth-loader-ring"></div>

                <p>{message}</p>

            </div>

        </div>
    );

}

export default AuthLoader;
