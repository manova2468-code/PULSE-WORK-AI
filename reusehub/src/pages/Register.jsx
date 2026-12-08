import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../service/taskService";
import { Leaf, ArrowRight, ShieldCheck, Recycle } from "lucide-react";

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "Buyer"
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await registerUser(form);

            alert(response.message || "Registration successful!");

            navigate("/login");

        } catch (error) {
            console.error("Registration Error:", error);
            console.error("Server Response:", error.response?.data);
            console.error("Status Code:", error.response?.status);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Registration failed"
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
                    <span className="eyebrow">A better cycle</span>
                    <h1>Good for your wallet.<br />Better for the planet.</h1>
                    <p>Buy, sell and reuse pre-loved products in a trusted local community.</p>
                    <div className="auth-features">
                        <div><Recycle size={18} /><span>Reduce everyday waste</span></div>
                        <div><ShieldCheck size={18} /><span>Safe and simple exchanges</span></div>
                    </div>
                </div>
                <p className="auth-credit">© 2026 ReUseHub Community</p>
            </aside>
            <main className="auth-form-side">
            <div className="auth-card">
                <div className="auth-heading">
                    <span className="eyebrow">Join the community</span>
                    <h2>Create your account</h2>
                    <p>Start giving useful things a second life.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">

                    <div>
                        <label className="block font-medium mb-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={form.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-1">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-1">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={form.phone}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            minLength={8}
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-1">
                            Register As
                        </label>
                        <select
                            name="role"
                            value={form.role}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="Buyer">Buyer</option>
                            <option value="Seller">Seller</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="auth-submit"
                    >
                        {loading ? "Registering..." : "Create account"} <ArrowRight size={17} />
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login">Sign in</Link>
                </p>

            </div>
            </main>
        </div>
    );
}

export default Register;