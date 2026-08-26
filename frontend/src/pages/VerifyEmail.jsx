import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { authAPI } from "../services/api";

const VerifyEmail = () => {
    const navigate = useNavigate();

    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");
        setLoading(true);

        try {
            const data = await authAPI.verifyEmail(code);

            setMessage(data.message);

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Verify your email"
            subtitle="Enter the 6-digit code sent to your email"
        >
            <form onSubmit={handleSubmit}>
                {error && <div className="error-message">{error}</div>}

                {message && (
                    <div className="success-message">{message}</div>
                )}

                <div className="input-group">
                    <label>Verification code</label>

                    <input
                        type="text"
                        placeholder="000000"
                        maxLength="6"
                        value={code}
                        onChange={(e) =>
                            setCode(e.target.value.replace(/\D/g, ""))
                        }
                        required
                    />
                </div>

                <button
                    className="primary-button"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Verifying..." : "Verify email"}
                </button>
            </form>
        </AuthLayout>
    );
};

export default VerifyEmail;