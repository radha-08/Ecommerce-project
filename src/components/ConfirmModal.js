import React from "react";

export default function ConfirmModal({ show, title='Confirm', message='Are you sure?', onConfirm, onCancel }){
  if (!show) return null;
  return (
    <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true" style={{background:'rgba(0,0,0,0.4)'}}>
      <div className="modal-dialog" role="document">
        <div className="modal-content slide-in-modal">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p>{message}</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
            <button className="btn btn-danger" onClick={onConfirm}>Confirm</button>
          </div>
        </div>
      </div>
    </div>
  );
}
