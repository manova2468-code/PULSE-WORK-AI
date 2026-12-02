import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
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

            // Connect your login API here when authentication is implemented.
            alert("Login API is not connected yet.");

        } catch (error) {
            alert(error.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <Card className="w-full max-w-md shadow-lg border-none">

                <CardHeader className="text-center space-y-2">

                    <div className="text-4xl">♻️</div>

                    <CardTitle className="text-3xl font-bold text-blue-600">
                        Welcome to ReUseHub
                    </CardTitle>

                    <CardDescription>
                        Login to discover affordable second-hand products
                        and give items a second life.
                    </CardDescription>

                </CardHeader>

                <CardContent>

                    <form onSubmit={handleSubmit}>

                        <div className="flex flex-col gap-5">

                            <div className="grid gap-2">

                                <Label htmlFor="email">
                                    Email Address
                                </Label>

                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="example@gmail.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="grid gap-2">

                                <Label htmlFor="password">
                                    Password
                                </Label>

                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login"}
                            </Button>

                        </div>

                    </form>

                </CardContent>

                <CardFooter className="flex flex-col gap-3">

                    <p className="text-sm text-gray-600">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            Sign Up
                        </Link>
                    </p>

                    <Link
                        to="/"
                        className="text-sm text-gray-500 hover:underline"
                    >
                        Back to Dashboard
                    </Link>

                </CardFooter>

            </Card>

        </div>
    );
}

export default Login;