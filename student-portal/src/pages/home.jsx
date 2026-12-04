import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
    return (
        <div className="container">

            <h1>Welcome to Student Portal</h1>

            <p>
                Your one-stop platform for managing academics.
            </p>

            <h2>Quick Stats</h2>

            <div className="stats">
                <div className="card">
                    <h3>Courses</h3>
                    <p>5</p>
                </div>

                <div className="card">
                    <h3>Assignments</h3>
                    <p>3</p>
                </div>

                <div className="card">
                    <h3>Attendance</h3>
                    <p>85%</p>
                </div>
            </div>

            <div className="btn-group">
                <Link to="/courses">
                    <button>View Courses</button>
                </Link>

                <Link to="/profile">
                    <button>View Profile</button>
                </Link>
            </div>

        </div>
    );
}

export default HomePage;