import React from "react";

import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div style={styles.container}>
      <h2>Welcome to IRCTC Dashboard</h2>

      <div style={styles.menu}>
        <Link to="/profile" style={styles.link}>
          Profile
        </Link>

        <Link to="/passenger" style={styles.link}>
          Passenger Master
        </Link>

        <Link to="/search" style={styles.link}>
          Search Train
        </Link>

        <Link to="/cancel" style={styles.link}>
          Cancel Ticket
        </Link>
      </div>
    </div>
  );
};

// Inline styles (you can move them to styles.css if you want)
const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    fontFamily: "Arial, sans-serif",
  },
  menu: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
    flexWrap: "wrap",
  },
  link: {
    textDecoration: "none",
    backgroundColor: "#1a73e8",
    color: "#fff",
    padding: "15px 25px",
    borderRadius: "8px",
    fontWeight: "bold",
  },
};

export default Dashboard;