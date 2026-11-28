
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {

        navigate("/");

    };

    return (

        <div className="dashboard-container">

            <nav className="dashboard-navbar">

                <h2>NEXORA</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </nav>

            <div className="dashboard-content">

                <div className="welcome-card">

                    <h1>Welcome to Nexora!</h1>

                    <p>
                        You have successfully logged in
                        to your account.
                    </p>

                    <div className="dashboard-icon">
                        🎉
                    </div>

                    <h3>Login Successful</h3>

                    <p>
                        Enjoy exploring your dashboard.
                    </p>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
