import "./RemoveUserModal.css";

const RemoveUserModal = ({ onDestroy, onConfirm }) => {
  return (
    <div className={`modal`}>
      <div className="modal-content">
        <i className="close" onClick={onDestroy}>
          X
        </i>
        <h1>Remove user?</h1>
        <div className="btns">
          <button className="accept" onClick={onConfirm}>
            Yes, remove
          </button>
          <button className="reject" onClick={onDestroy}>
            No, remain
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveUserModal;
