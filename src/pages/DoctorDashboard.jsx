import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const navigate = useNavigate(); // ✅ FIX: define navigate

  return (
    <div style={{ padding: "25px" }}>

      {/* HEADER */}
      <div style={header}>
        <h1>👨‍⚕️ Doctor Dashboard</h1>
        <p>Manage patients, appointments and communication efficiently</p>
      </div>

      {/* STATS CARDS */}
      <div style={grid}>

        <div className="card">
          <h3>👥 Total Patients</h3>
          <h2>20</h2>
        </div>

        <div className="card">
          <h3>📅 Appointments Today</h3>
          <h2>5</h2>
        </div>

        <div className="card">
          <h3>💬 Messages</h3>
          <h2>3</h2>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div style={{ marginTop: "30px" }}>

        <h2>⚡ Quick Actions</h2>

        <div style={actionGrid}>

          <button onClick={() => navigate("/patients")}>
            ➕ Add Patient
          </button>

          <button onClick={() => navigate("/patients")}>
            📄 View Records
          </button>

          <button onClick={() => navigate("/chat")}>
            💬 Open Chat
          </button>

          <button onClick={() => alert("Appointments page coming soon")}>
            📅 Appointments
          </button>

        </div>

      </div>

    </div>
  );
};

/* STYLES */
const header = {
  marginBottom: "20px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "15px"
};

const actionGrid = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px"
};

export default DoctorDashboard;