import {Routes,Route} from "react-router-dom";
import JobFormPage from "./pages/JobFormPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import AnalyticsPage from "./pages/AnalyticsPage.jsx";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
  <Route path="/" element={<DashboardPage />} />
  <Route path="/add-job" element={<JobFormPage />} />
  <Route path="/edit-job/:id" element={<JobFormPage />} />
  <Route path="/analytics" element={<AnalyticsPage />} />
</Routes>
    </>
  );
}

export default App;