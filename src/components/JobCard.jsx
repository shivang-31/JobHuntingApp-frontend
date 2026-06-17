import DeleteModal from "./DeleteModal";
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/dashboard.css";

function JobCard({ job, onDelete }) {
  const [showModal, setShowModal] = useState(false);

  const handleDeleteClick = () => {
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    onDelete(job._id);
    setShowModal(false);
  };

  const handleCancelDelete = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="job-card">
        <h3 className="job-company">
          {job.companyName}
        </h3>

        <p className="job-info">
          <strong>Role:</strong> {job.role}
        </p>

        <p className="job-info">
          <strong>Status:</strong> {job.status}
        </p>

        <p className="job-info">
          <strong>Applied Date:</strong>{" "}
          {job.appliedDate
            ? new Date(job.appliedDate).toLocaleDateString()
            : "N/A"}
        </p>

        <div className="job-actions">
          <Link to={`/edit-job/${job._id}`}>
            <button className="edit-btn">
              Edit
            </button>
          </Link>

          <button
            className="delete-btn"
            onClick={handleDeleteClick}
          >
            Delete
          </button>
        </div>
      </div>

      {showModal && (
        <DeleteModal
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </>
  );
}

export default JobCard;