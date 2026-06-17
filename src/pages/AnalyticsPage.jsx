import { useEffect, useState } from "react";
import StatsCard from "../components/StatsCard";
import { getStats } from "../services/JobApi";
import "../styles/analytics.css";

function AnalyticsPage() {
  const [stats, setStats] = useState({
    needToApply: 0,
    appliedJobs: 0,
    interviewScheduled: 0,
    interviewCompleted: 0,
    rejectedJobs: 0,
    offerReceived: 0,
    successRate: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getStats();

      setStats(response.data.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 className="loading-state">Loading Analytics...</h2>;
  }

  return (
    <div className="analytics-container">
      <h1 className="analytics-title">
        Analytics Dashboard
      </h1>

      <div className="stats-grid">
        <StatsCard
          title="Need To Apply"
          value={stats.needToApply}
        />

        <StatsCard
          title="Applied Jobs"
          value={stats.appliedJobs}
        />

        <StatsCard
          title="Interview Scheduled"
          value={stats.interviewScheduled}
        />

        <StatsCard
          title="Interview Completed"
          value={stats.interviewCompleted}
        />

        <StatsCard
          title="Rejected Jobs"
          value={stats.rejectedJobs}
        />

        <StatsCard
          title="Offer Received"
          value={stats.offerReceived}
        />

        <StatsCard
          title="Success Rate"
          value={`${stats.successRate}%`}
        />
      </div>
    </div>
  );
}

export default AnalyticsPage;