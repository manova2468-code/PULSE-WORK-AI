import { useState } from "react";
import { loginUser } from "../service/taskService";
import { useNavigate, Link } from "react-router-dom";
import { Leaf, ArrowRight, Recycle, ShieldCheck } from "lucide-react";
import socket from "../service/socket";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await loginUser({
                email,
                password
            });

            alert(response.message || "Login successful!");

            // Navigate all users to dashboard
            socket.connect();
            navigate("/dashboard");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <aside className="auth-story">
                <Link to="/register" className="auth-brand"><span><Leaf size={18} /></span>ReUseHub</Link>
                <div className="auth-story-copy">
                    <span className="eyebrow">Welcome back</span>
                    <h1>One marketplace.<br />Many second chances.</h1>
                    <p>Pick up where you left off and keep useful things moving.</p>
                    <div className="auth-features">
                        <div><Recycle size={18} /><span>Reduce everyday waste</span></div>
                        <div><ShieldCheck size={18} /><span>Safe and simple exchanges</span></div>
                    </div>
                </div>
                <p className="auth-credit">© 2026 ReUseHub Community</p>
            </aside>
            <main className="auth-form-side">
            <form
                onSubmit={handleLogin}
                className="auth-card auth-login-card"
            >
                <div className="auth-heading">
                    <span className="eyebrow">Member access</span>
                    <h2>Welcome back</h2>
                    <p>Sign in to your ReUseHub account.</p>
                </div>

                <div className="mb-4">
                    <label className="block mb-2 font-medium">
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block mb-2 font-medium">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="auth-submit"
                >
                    {loading ? "Signing in..." : "Sign in"} <ArrowRight size={17} />
                </button>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className=""
                    >
                        Register
                    </Link>
                </p>

            </form>
            </main>
        </div>
    );
}

export default Login;