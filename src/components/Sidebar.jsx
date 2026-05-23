import { Link } from "react-router-dom";

const Sidebar = () => {

  return (

    <div style={{ width: "200px", float: "left" }}>

      <h3>Menu</h3>

      <Link to="/doctor-dashboard">Dashboard</Link><br />
      <Link to="/patients">Patients</Link><br />
      <Link to="/chat">Chat</Link><br />

    </div>
  );
};

export default Sidebar;