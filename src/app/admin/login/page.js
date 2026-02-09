"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {

    const router = useRouter();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = e => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const submit = async e => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const res = await fetch("/api/auth/admin-login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            const data = await res.json();

            if (!data.success) {
                setError(data.message);
                setLoading(false);
                return;
            }

            // Save token to localStorage
            localStorage.setItem("token", data.token);

            // Redirect based on role
            if (data.role === "admin") {
                router.push("/admin/dashboard");
            } else {
                router.push("/dashboard");
            }

        } catch (error) {
            setError("Server error. Try again.");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">

            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]">

                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <img
                        src="/ERW.png"
                        className="h-20 object-contain"
                        alt="ERW Logo"
                    />
                </div>

                {/* Title */}
                <h2 className="text-center text-2xl font-bold text-gray-800 mb-2">
                    Sign In
                </h2>

                <p className="text-center text-sm text-gray-500 mb-6">
                    Login to your account
                </p>

                {/* Error */}
                {error && (
                    <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={submit}>

                    {/* Email */}
                    <div className="mb-4">
                        <input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            className="
                w-full
                px-4
                py-3
                rounded-lg
                border
                border-gray-300
                bg-white
                text-gray-900
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-purple-500
                focus:border-purple-500
                transition
              "
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-6">
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            className="
                w-full
                px-4
                py-3
                rounded-lg
                border
                border-gray-300
                bg-white
                text-gray-900
                placeholder-gray-400
                focus:outline-none
                focus:ring-2
                focus:ring-purple-500
                focus:border-purple-500
                transition
              "
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Button */}
                    <button
                        disabled={loading}
                        className="
              w-full
              py-3
              rounded-lg
              text-white
              font-semibold
              transition
              hover:opacity-90
              active:scale-95
            "
                        style={{
                            background:
                                "linear-gradient(135deg, rgb(101,73,133), rgb(150,120,190))"
                        }}
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>

                </form>

                {/* Register Link */}
                <p className="text-center text-sm mt-4 text-gray-600">
                    Don’t have an account?{" "}
                    <Link
                        href="/admin/register"
                        className="text-purple-700 font-semibold hover:underline"
                    >
                        Register
                    </Link>
                </p>

                {/* Footer */}
                <p className="text-xs text-center mt-6 text-gray-400">
                    © {new Date().getFullYear()} ERW Exams
                </p>

            </div>

        </div>
    );
}
