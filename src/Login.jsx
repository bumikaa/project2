import "./Login.jsx";

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>User Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button >Login</button>
      </div>
    </div>
  );
};

export default Login;
