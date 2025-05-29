import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const LoginForms: React.FC = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ email, password });

        const loginSync = async () => {
            // Simulate a login action
            console.log("Simulating login...");
            await login({
            email: "johndoe@example.com",
            password: "password123"
            })
            console.log("Logged in successfully");
        }

        loginSync();

    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full max-w-3xl mx-auto p-6 rounded-lg"
        >
            <h1 className="text-3xl font-bold text-center mb-6">Login into our platform</h1>
            <div className="mb-6">
                <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                >
                    Email
                </label>
                <input
                    type="email"
                    id="email"
                    data-testid="login-email-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 text-lg border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            <div className="mb-6">
                <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-2"
                >
                    Password
                </label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        data-testid="login-password-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-3 text-lg border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 px-3 text-sm text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
            </div>
            <button
                type="submit"
                data-testid="login-submit-button"
                className="w-full bg-blue-primary text-white py-3 px-4 text-lg rounded-md hover:bg-blue-primary-hover cursor-pointer"
            >
                Login
            </button>
            <p className="mt-6 text-sm text-center text-gray-600">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="text-blue-primary hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    Register
                </Link>
            </p>
        </form>
    );
};

export default LoginForms;
