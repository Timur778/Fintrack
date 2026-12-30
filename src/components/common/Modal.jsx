import { X } from "lucide-react";
import "./Modal.css";

function Modal({ title, description, children, onClose }) {
  return (
    <div className="modal-overlay">
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="modal-title">{title}</h2>
            <p>{description}</p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
            type="button"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        <div className="modal-content">{children}</div>
      </section>
    </div>
  );
}

export default Modal;
