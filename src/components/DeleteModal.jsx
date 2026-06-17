import "../styles/modal.css";

function DeleteModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>⚠️ Confirm Delete</h3>

        <p>
          Are you sure you want to delete this
          job application?
        </p>

        <div className="modal-actions">
          <button
            className="modal-delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>

          <button
            className="modal-cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;