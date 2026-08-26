const AuthLayout = ({ title, subtitle, children }) => {
    return (
        <main className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="logo">A</div>

                    <h1>{title}</h1>
                    <p>{subtitle}</p>
                </div>

                {children}
            </div>
        </main>
    );
};

export default AuthLayout;