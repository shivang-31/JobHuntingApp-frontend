import { useState } from "react";
import SearchBar from "../components/SearchBar";
import JobCard from "../components/JobCard";
import FilterDropdown from "../components/FilterDropdown";
import { useEffect } from "react";
import { getAllJobs,deleteJob } from "../services/JobApi";
import "../styles/dashboard.css";

function DashboardPage() {

  const handleDelete = async (id) => {
  try {
    await deleteJob(id);

    setJobs((prevJobs) =>
      prevJobs.filter((job) => job._id !== id)
    );
  } catch (error) {
    console.error("Error deleting job:", error);
  }
};
const fetchJobs = async () => {
  try {
    const response = await getAllJobs();

    setJobs(response.data.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
  
  useEffect(() => {
   fetchJobs();
}, []);

  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  

  // Filtering logic lives here in Dashboard
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
  job.companyName
    .toLowerCase()
    .includes(searchTerm.toLowerCase()) ||

  job.role
    .toLowerCase()
    .includes(searchTerm.toLowerCase());
const matchesStatus =
   statusFilter === "All"
      ? true
      : job.status === statusFilter;    return matchesSearch && matchesStatus;
  });
if (loading) {
  return <h2>Loading jobs...</h2>;
}
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>
      <div className="dashboard-controls">
      <SearchBar onSearch={setSearchTerm} />
      <FilterDropdown
        options={[
  "Need To Apply",
  "Applied",
  "Interview Scheduled",
  "Interview Completed",
  "Rejected",
  "Offer Received"
]}
onSelect={setStatusFilter}
/>
</div>

    {filteredJobs.length === 0 ? (
  <div className="empty-state">
    <h3>No Job Applications Found</h3>
    <p>
      Click "Add Job" to start tracking your applications.
    </p>
  </div>
) : (
  <div className="jobs-grid">
    {filteredJobs.map((job) => (
      <JobCard
        key={job._id}
        job={job}
        onDelete={handleDelete}
      />
    ))}
  </div>
)}
    </div>
  );
}

export default DashboardPage;
