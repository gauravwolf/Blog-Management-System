import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            window.location.href = "/dashboard";
        }
    }, []);

    const handleLogin = async () => {
        try {
            setLoading(true);

            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password,
                }
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            toast.success("Login Successful");

            window.location.href ="/dashboard";

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Login Failed"
            );
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">
            <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-6">
                    Admin Login
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full p-3 border rounded-lg mb-4"
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    className="w-full p-3 border rounded-lg mb-4"
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </div>
        </div>
    );
}

export default Login;