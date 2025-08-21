import React, { useState } from "react";
import { User, Mail, Lock } from "lucide-react";
import loginImage from "../../assets/loginmain.jpg";
import Loading from "../../components/Loading";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setIsAuthenticated } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      if (email === "admin@example.com" && password === "admin123") {
        setIsAuthenticated(true);
        navigate("/admin");
      } else {
        setError("Invalid email or password.");
      }
    }, 1500);
  };

  return (
    <div>
      <div
        className="min-h-screen flex items-center justify-center py-4"
        style={{ backgroundImage: `url(${loginImage})` }}
      >
        <div className="container mx-auto">
          <div className="flex justify-center">
            <div className="w-full sm:w-8/12 md:w-6/12 lg:w-5/12 xl:w-4/12">
              <div className=" bg-white/30 backdrop-blur-md  rounded-4xl shadow-xl border-none">
                <div className="p-4 sm:p-5">
                  <div className="text-center mb-4">
                    <div className="inline-flex items-center justify-center rounded-full mb-3 border border-gray-300 w-20 h-20 bg-white/30 backdrop-blur-md ">
                      <User className="text-black w-8 h-8 z-20" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                      Welcome Back!
                    </h2>
                    <p className="text-gray-500 mb-0">
                      Enter your credentials to access your account
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <Mail className="text-gray-400 w-5 h-5" />
                        </div>
                        <input
                          type="email"
                          id="email"
                          placeholder="your.email@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={loading}
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300"
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                          <Lock className="text-gray-400 w-5 h-5" />
                        </div>
                        <input
                          type="password"
                          id="password"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          disabled={loading}
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300"
                        />
                      </div>
                    </div>

                    {error && (
                      <div
                        className="flex items-center p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg"
                        role="alert"
                      >
                        <i className="fas fa-exclamation-triangle mr-2"></i>
                        <span>{error}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3 px-4 mb-4 text-lg font-semibold text-black border border-gray-300 bg-white/30 backdrop-blur-md rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={loading}
                    >
                      {loading ? <Loading text="Signing in..." /> : "Sign In"}
                    </button>

                    <div
                      className="p-4 mb-4 text-sm text-black bg-white/10 backdrop-blur-md rounded-lg border border-blue-200"
                      role="alert"
                    >
                      <div className="flex justify-between">
                        <div>
                          <div className="font-semibold mb-1">
                            Demo Credentials:
                          </div>
                          <p>
                            <strong>Email:</strong> admin@example.com
                            <br />
                            <strong>Password:</strong> admin123
                          </p>
                        </div>
                        <div>
                          <div className="font-semibold mb-1">
                            User Credentials:
                          </div>
                          <p>
                            <strong>Email:</strong> user@example.com
                            <br />
                            <strong>Password:</strong> user123
                          </p>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
