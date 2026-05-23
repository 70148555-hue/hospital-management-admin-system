const UserDashboard = () => {
  return (
    <div className="dashboard">
      <h1>
        Hospital Management System
      </h1>

      <p>
        Welcome to your dashboard
      </p>

      <div className="dashboard-cards">

        <div className="card-box">
          <h3>Total Patients</h3>
          <p>120</p>
        </div>

        <div className="card-box">
          <h3>Doctors</h3>
          <p>25</p>
        </div>

        <div className="card-box">
          <h3>Appointments</h3>
          <p>56</p>
        </div>

        <div className="card-box">
          <h3>Messages</h3>
          <p>18</p>
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;