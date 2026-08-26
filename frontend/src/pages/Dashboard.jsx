import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
    const { user, logout } = useAuth();

    return (
        <main className="dashboard">
            <nav className="navbar">
                <div className="brand">Authorization</div>

                <button
                    className="logout-button"
                    onClick={logout}
                >
                    Logout
                </button>
            </nav>

            <section className="dashboard-content">
                <div className="dashboard-card">
                    <div className="avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <h1>Welcome, {user?.name}</h1>

                    <p className="dashboard-email">
                        {user?.email}
                    </p>

                    <div className="account-status">
                        <span className="status-dot"></span>
                        Email verified
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Dashboard;