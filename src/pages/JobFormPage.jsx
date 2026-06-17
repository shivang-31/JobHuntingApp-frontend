import { useState, useEffect } from "react";
import {
  createJob,
  getJobById,
  updateJob,
} from "../services/JobApi";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/jobform.css";

function JobFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    jobLink: "",
    status: "Need To Apply",
    note: "",
    appliedDate: "",
    interviewDate: "",
  });
useEffect(() => {
  if (!id) return;

  const fetchJob = async () => {
    try {
      const response = await getJobById(id);

      setFormData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  fetchJob();
}, [id]);
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (id) {
      await updateJob(id, formData);

      alert("Job updated successfully");
    } else {
      await createJob(formData);

      alert("Job added successfully");
    }

    navigate("/");
  } catch (error) {
    console.error(error);

    alert("Operation failed");
  }
};

  return (
    <div className="job-form-container">
      <h1 className="job-form-title">
  {id ? "Edit Job" : "Add New Job"}
</h1>

      <form
  className="job-form"
  onSubmit={handleSubmit}
>
        <div>
          <label>Company Name</label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Job Link</label>
          <input
            type="url"
            name="jobLink"
            value={formData.jobLink}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Need To Apply">Need To Apply</option>
            <option value="Applied">Applied</option>
            <option value="Interview Scheduled">
              Interview Scheduled
            </option>
            <option value="Interview Completed">
              Interview Completed
            </option>
            <option value="Rejected">Rejected</option>
            <option value="Offer Received">Offer Received</option>
          </select>
        </div>

        <div>
          <label>Applied Date</label>
          <input
            type="date"
            name="appliedDate"
              value={formData.appliedDate ? formData.appliedDate.split("T")[0] : ""}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Interview Date</label>
          <input
            type="date"
            name="interviewDate"
            value={
  formData.interviewDate
    ? formData.interviewDate.split("T")[0]
    : ""
}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Notes</label>
          <textarea
            name="note"
            rows="5"
            value={formData.note}
            onChange={handleChange}
          />
        </div>

        <button
  className="submit-btn"
  type="submit"
>
  {id ? "Update Job" : "Save Job Application"}
</button>
      </form>
    </div>
  );
}

export default JobFormPage;