const API_URL = "http://localhost:5000/api/auth";

const request = async (endpoint, options = {}) => {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};

export const authAPI = {
    signup: (userData) =>
        request("/signup", {
            method: "POST",
            body: JSON.stringify(userData),
        }),

    login: (userData) =>
        request("/login", {
            method: "POST",
            body: JSON.stringify(userData),
        }),

    logout: () =>
        request("/logout", {
            method: "POST",
        }),

    verifyEmail: (code) =>
        request("/verify-email", {
            method: "POST",
            body: JSON.stringify({ code }),
        }),

    forgotPassword: (email) =>
        request("/forgot-password", {
            method: "POST",
            body: JSON.stringify({ email }),
        }),

    resetPassword: (token, password) =>
        request(`/reset-password/${token}`, {
            method: "POST",
            body: JSON.stringify({ password }),
        }),

    checkAuth: () =>
        request("/check-auth"),
};