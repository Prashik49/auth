import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import { authAPI } from "../services/api";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");
        setLoading(true);

        try {
            const data = await authAPI.forgotPassword(email);
            setMessage(data.message);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Forgot password?"
            subtitle="Enter your email and we'll send you a reset link"
        >
            <form onSubmit={handleSubmit}>
                {error && <div className="error-message">{error}</div>}

                {message && (
                    <div className="success-message">{message}</div>
                )}

                <Input
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button
                    className="primary-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Send reset link"}
                </button>
            </form>

            <p className="auth-footer">
                Remember your password?{" "}
                <Link to="/login">Back to login</Link>
            </p>
        </AuthLayout>
    );
};

export default ForgotPassword;