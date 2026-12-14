import Sidebar from "./components/Sidebar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <header className="topbar">
          <h2>Dashboard</h2>
          <div className="admin-profile">
            <span>Admin</span>
          </div>
        </header>

        <section className="welcome-section">
          <h1>Welcome Back, Admin!</h1>
          <p>Here is what is happening in your school today.</p>
        </section>

        <section className="stats-container">
          <div className="stat-card">
            <h3>Total Students</h3>
            <h1>1,250</h1>
          </div>

          <div className="stat-card">
            <h3>Total Teachers</h3>
            <h1>85</h1>
          </div>

          <div className="stat-card">
            <h3>Total Classes</h3>
            <h1>32</h1>
          </div>

          <div className="stat-card">
            <h3>Attendance</h3>
            <h1>92%</h1>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;